import { useEffect, useState, useCallback } from 'react';
import { onAuthStateChanged, signInWithEmailAndPassword, signOut as fbSignOut } from 'firebase/auth';
import { auth } from '../config/firebase.js';
import { usernameToEmail, emailToUsername } from '../config/usernames.js';

const MESSAGES = {
  'auth/invalid-credential': 'Wrong username or password.',
  'auth/invalid-email': 'Wrong username or password.',
  'auth/user-not-found': 'Wrong username or password.',
  'auth/wrong-password': 'Wrong username or password.',
  'auth/user-disabled': 'This account is turned off. Ask the site manager.',
  'auth/too-many-requests': 'Too many tries. Wait a few minutes and try again.',
  'auth/network-request-failed': 'No connection. Check your internet and try again.',
};

export function useAuth() {
  const [user, setUser] = useState(undefined); // undefined = still loading

  useEffect(() => {
    if (!auth) { setUser(null); return undefined; }
    return onAuthStateChanged(auth, (u) => setUser(u ?? null));
  }, []);

  const signIn = useCallback(async (username, password) => {
    try {
      await signInWithEmailAndPassword(auth, usernameToEmail(username), password);
      return null;
    } catch (e) {
      return MESSAGES[e.code] || 'Couldn’t sign in. Try again.';
    }
  }, []);

  const signOut = useCallback(() => fbSignOut(auth), []);

  return {
    user,
    username: user ? emailToUsername(user.email) : null,
    loading: user === undefined,
    signIn,
    signOut,
  };
}
