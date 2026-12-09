import { useCallback } from 'react';
import { auth } from '../config/firebase.js';
import { ADMIN_ENDPOINT } from '../config/constants.js';

// Calls the server-side admin function with the signed-in user's ID token.
export async function callAdmin(action, payload = {}) {
  const user = auth?.currentUser;
  if (!user) throw new Error('Please sign in again.');
  const token = await user.getIdToken();
  let res;
  try {
    res = await fetch(ADMIN_ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
      body: JSON.stringify({ action, payload }),
    });
  } catch {
    throw Object.assign(new Error('No connection. Try again.'), { status: 0 });
  }
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw Object.assign(new Error(data.error || 'Something went wrong.'), { status: res.status });
  return data;
}

export function useAdminApi() {
  return useCallback(callAdmin, []);
}
