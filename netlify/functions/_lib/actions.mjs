import { FieldValue } from 'firebase-admin/firestore';
import { adminAuth, adminDb, adminUsernames } from './firebaseAdmin.mjs';
import {
  USERNAME_PATTERN, normalizeUsername, usernameToEmail, emailToUsername,
} from '../../../src/config/usernames.js';

const fail = (status, message) => Object.assign(new Error(message), { status, expose: true });

function cleanName(raw) {
  const name = String(raw ?? '').trim();
  if (name.length < 1 || name.length > 30) throw fail(400, 'Name must be 1–30 characters.');
  return name;
}
function cleanPassword(raw) {
  const pw = String(raw ?? '');
  if (pw.length < 8 || pw.length > 128) throw fail(400, 'Password must be at least 8 characters.');
  return pw;
}
function cleanUid(raw) {
  const uid = String(raw ?? '');
  if (!/^[A-Za-z0-9_-]{1,128}$/.test(uid)) throw fail(400, 'Unknown member.');
  return uid;
}

// Ensures an admin who was created in the Firebase Console has a profile.
export async function whoami(caller) {
  const ref = adminDb().doc(`users/${caller.uid}`);
  const snap = await ref.get();
  if (!snap.exists) {
    await ref.set({ username: caller.username, displayName: caller.username, createdAt: FieldValue.serverTimestamp() });
  }
  return { isAdmin: true };
}

export async function listMembers() {
  const [{ users }, profiles] = await Promise.all([
    adminAuth().listUsers(1000),
    adminDb().collection('users').get(),
  ]);
  const names = new Map(profiles.docs.map((d) => [d.id, d.data().displayName]));
  const admins = adminUsernames();
  return {
    members: users
      .map((u) => {
        const username = emailToUsername(u.email);
        return {
          uid: u.uid,
          username,
          displayName: names.get(u.uid) ?? null,
          isAdmin: admins.includes(username),
          lastSignIn: u.metadata.lastSignInTime ?? null,
        };
      })
      .sort((a, b) => a.username.localeCompare(b.username)),
  };
}

export async function createMember({ username, displayName, password }) {
  const name = normalizeUsername(username);
  if (!USERNAME_PATTERN.test(name)) {
    throw fail(400, 'Username: 2–20 characters, lowercase letters, numbers, dot, dash or underscore.');
  }
  const user = await adminAuth()
    .createUser({ email: usernameToEmail(name), password: cleanPassword(password), displayName: cleanName(displayName) })
    .catch((e) => {
      if (e.code === 'auth/email-already-exists') throw fail(409, 'That username is taken.');
      throw e;
    });
  await adminDb().doc(`users/${user.uid}`).set({
    username: name, displayName: cleanName(displayName), createdAt: FieldValue.serverTimestamp(),
  });
  return { uid: user.uid };
}

export async function setPassword({ uid, password }) {
  const id = cleanUid(uid);
  await adminAuth().updateUser(id, { password: cleanPassword(password) });
  await adminAuth().revokeRefreshTokens(id); // signs them out on other devices
  return { ok: true };
}

export async function renameMember({ uid, displayName }) {
  await adminDb().doc(`users/${cleanUid(uid)}`).update({ displayName: cleanName(displayName) });
  return { ok: true };
}

export async function deleteMember({ uid }, caller) {
  const id = cleanUid(uid);
  if (id === caller.uid) throw fail(400, 'You can’t delete your own account.');
  const db = adminDb();
  const entries = await db.collection('entries').where('ownerId', '==', id).get();
  const writer = db.bulkWriter();
  entries.docs.forEach((d) => writer.delete(d.ref));
  writer.delete(db.doc(`users/${id}`));
  await writer.close();
  await adminAuth().deleteUser(id);
  return { ok: true, deletedEntries: entries.size };
}
