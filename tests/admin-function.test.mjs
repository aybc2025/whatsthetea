// Exercises netlify/functions/admin.mjs against the Auth + Firestore emulators.
// Run with: npm run test:admin  (needs Java for the emulators)
import { test, before } from 'node:test';
import assert from 'node:assert/strict';
import { generateKeyPairSync } from 'node:crypto';

process.env.FIREBASE_AUTH_EMULATOR_HOST ||= '127.0.0.1:9099';
process.env.FIRESTORE_EMULATOR_HOST ||= '127.0.0.1:8080';
process.env.FIREBASE_PROJECT_ID = 'demo-tea';
process.env.FIREBASE_CLIENT_EMAIL = 'test@demo-tea.iam.gserviceaccount.com';
process.env.FIREBASE_PRIVATE_KEY = generateKeyPairSync('rsa', { modulusLength: 2048 })
  .privateKey.export({ type: 'pkcs8', format: 'pem' });
process.env.ADMIN_USERNAMES = 'boss';

const AUTH = `http://${process.env.FIREBASE_AUTH_EMULATOR_HOST}/identitytoolkit.googleapis.com/v1`;
const { default: handler } = await import('../netlify/functions/admin.mjs');
const { usernameToEmail } = await import('../src/config/usernames.js');

async function rest(path, body) {
  const r = await fetch(`${AUTH}/${path}?key=fake`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) });
  return r.json();
}
async function token(username, password) {
  const r = await rest('accounts:signInWithPassword', { email: usernameToEmail(username), password, returnSecureToken: true });
  assert.ok(r.idToken, `sign-in failed for ${username}`);
  return r.idToken;
}
async function call(tok, action, payload) {
  const res = await handler(new Request('http://x/api/admin', {
    method: 'POST', headers: { Authorization: `Bearer ${tok}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({ action, payload }),
  }));
  return [res.status, await res.json()];
}

let bossTok;
before(async () => {
  await fetch(`http://${process.env.FIREBASE_AUTH_EMULATOR_HOST}/emulator/v1/projects/demo-tea/accounts`, { method: 'DELETE' });
  await rest('accounts:signUp', { email: usernameToEmail('boss'), password: 'manager-pass-1' });
  bossTok = await token('boss', 'manager-pass-1');
});

test('manager: whoami creates their profile', async () => {
  const [s, b] = await call(bossTok, 'whoami');
  assert.equal(s, 200); assert.equal(b.isAdmin, true);
});

test('manager can create, rename, reset and remove a member', async () => {
  let [s, b] = await call(bossTok, 'create', { username: 'Noa', displayName: 'Noa', password: 'sencha-mint-123' });
  assert.equal(s, 200);
  [s] = await call(bossTok, 'create', { username: 'noa', displayName: 'Noa 2', password: 'sencha-mint-123' });
  assert.equal(s, 409);
  [s] = await call(bossTok, 'create', { username: 'x', displayName: 'X', password: 'short' });
  assert.equal(s, 400);
  await token('noa', 'sencha-mint-123');

  [s, b] = await call(bossTok, 'list');
  const noa = b.members.find((m) => m.username === 'noa');
  assert.equal(noa.displayName, 'Noa');
  [s] = await call(bossTok, 'rename', { uid: noa.uid, displayName: 'Noa K' }); assert.equal(s, 200);
  [s] = await call(bossTok, 'setPassword', { uid: noa.uid, password: 'oolong-chai-456' }); assert.equal(s, 200);
  await token('noa', 'oolong-chai-456');
  [s] = await call(bossTok, 'delete', { uid: noa.uid }); assert.equal(s, 200);
});

test('manager cannot delete themselves', async () => {
  const [, b] = await call(bossTok, 'list');
  const me = b.members.find((m) => m.username === 'boss');
  const [s] = await call(bossTok, 'delete', { uid: me.uid });
  assert.equal(s, 400);
});

test('members and strangers are refused', async () => {
  await call(bossTok, 'create', { username: 'dan', displayName: 'Dan', password: 'earl-grey-789' });
  const danTok = await token('dan', 'earl-grey-789');
  assert.equal((await call(danTok, 'whoami'))[0], 403);
  assert.equal((await call(danTok, 'create', { username: 'evil', displayName: 'E', password: 'password123' }))[0], 403);
  assert.equal((await call('not-a-token', 'list'))[0], 401);
});
