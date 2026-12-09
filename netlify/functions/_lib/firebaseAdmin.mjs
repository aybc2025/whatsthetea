import { initializeApp, getApps, cert } from 'firebase-admin/app';
import { getAuth } from 'firebase-admin/auth';
import { getFirestore } from 'firebase-admin/firestore';

function env(name) {
  return (globalThis.Netlify?.env?.get(name)) ?? process.env[name];
}

export function adminApp() {
  if (getApps().length) return getApps()[0];
  const projectId = env('FIREBASE_PROJECT_ID');
  const clientEmail = env('FIREBASE_CLIENT_EMAIL');
  const privateKey = env('FIREBASE_PRIVATE_KEY')?.replace(/\\n/g, '\n');
  if (!projectId || !clientEmail || !privateKey) {
    throw Object.assign(new Error('Server is not configured'), { status: 500, expose: true });
  }
  return initializeApp({ credential: cert({ projectId, clientEmail, privateKey }) });
}

export const adminAuth = () => getAuth(adminApp());
export const adminDb = () => getFirestore(adminApp());

export function adminUsernames() {
  return (env('ADMIN_USERNAMES') || '')
    .split(',').map((s) => s.trim().toLowerCase()).filter(Boolean);
}
