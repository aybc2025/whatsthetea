// Run with: npm run test:rules  (starts the Firestore emulator; needs Java)
import { test, before, after, beforeEach } from 'node:test';
import { readFileSync } from 'node:fs';
import {
  initializeTestEnvironment, assertSucceeds, assertFails,
} from '@firebase/rules-unit-testing';
import {
  doc, setDoc, getDoc, updateDoc, deleteDoc, addDoc, collection, serverTimestamp, Timestamp,
} from 'firebase/firestore';

let env;
const entry = (ownerId, extra = {}) => ({
  ownerId, tea: 'Sencha', kind: 'green', drankAt: Timestamp.now(), note: '',
  createdAt: serverTimestamp(), updatedAt: serverTimestamp(), ...extra,
});

before(async () => {
  env = await initializeTestEnvironment({
    projectId: 'demo-tea',
    firestore: { rules: readFileSync('firestore.rules', 'utf8'), host: '127.0.0.1', port: 8080 },
  });
});
after(async () => { await env.cleanup(); });

beforeEach(async () => {
  await env.clearFirestore();
  await env.withSecurityRulesDisabled(async (ctx) => {
    const db = ctx.firestore();
    await setDoc(doc(db, 'users/alice'), { username: 'alice', displayName: 'Alice', createdAt: Timestamp.now() });
    await setDoc(doc(db, 'users/bob'), { username: 'bob', displayName: 'Bob', createdAt: Timestamp.now() });
    await setDoc(doc(db, 'entries/a1'), { ...entry('alice'), createdAt: Timestamp.now(), updatedAt: Timestamp.now() });
  });
});

const as = (uid) => env.authenticatedContext(uid).firestore();

test('signed-out visitors read nothing', async () => {
  await assertFails(getDoc(doc(env.unauthenticatedContext().firestore(), 'entries/a1')));
});

test('an account without a profile (self sign-up) reads nothing', async () => {
  await assertFails(getDoc(doc(as('stranger'), 'entries/a1')));
  await assertFails(addDoc(collection(as('stranger'), 'entries'), entry('stranger')));
});

test('members read everyone’s entries', async () => {
  await assertSucceeds(getDoc(doc(as('bob'), 'entries/a1')));
});

test('members create their own entries only', async () => {
  await assertSucceeds(addDoc(collection(as('bob'), 'entries'), entry('bob')));
  await assertFails(addDoc(collection(as('bob'), 'entries'), entry('alice')));
});

test('entries are validated', async () => {
  const db = as('bob');
  await assertFails(addDoc(collection(db, 'entries'), entry('bob', { kind: 'coffee' })));
  await assertFails(addDoc(collection(db, 'entries'), entry('bob', { tea: '' })));
  await assertFails(addDoc(collection(db, 'entries'), entry('bob', { note: 'x'.repeat(281) })));
  await assertFails(addDoc(collection(db, 'entries'), entry('bob', { extra: 1 })));
});

test('owner can edit and delete; others cannot', async () => {
  await assertFails(updateDoc(doc(as('bob'), 'entries/a1'), { tea: 'Hacked', updatedAt: serverTimestamp() }));
  await assertFails(deleteDoc(doc(as('bob'), 'entries/a1')));
  await assertSucceeds(updateDoc(doc(as('alice'), 'entries/a1'), { tea: 'Gyokuro', updatedAt: serverTimestamp() }));
  await assertSucceeds(deleteDoc(doc(as('alice'), 'entries/a1')));
});

test('owner cannot hand an entry to someone else', async () => {
  await assertFails(updateDoc(doc(as('alice'), 'entries/a1'), { ownerId: 'bob', updatedAt: serverTimestamp() }));
});

test('profiles: change own display name only', async () => {
  await assertSucceeds(updateDoc(doc(as('alice'), 'users/alice'), { displayName: 'Ali' }));
  await assertFails(updateDoc(doc(as('alice'), 'users/alice'), { username: 'root' }));
  await assertFails(updateDoc(doc(as('alice'), 'users/bob'), { displayName: 'X' }));
  await assertFails(setDoc(doc(as('carol'), 'users/carol'), { username: 'carol', displayName: 'C' }));
});
