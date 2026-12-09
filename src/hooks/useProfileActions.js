import { useCallback } from 'react';
import { doc, updateDoc } from 'firebase/firestore';
import { db } from '../config/firebase.js';
import { validateName } from '../lib/validate.js';

export function useProfileActions(uid) {
  const rename = useCallback(async (name) => {
    const problem = validateName(name);
    if (problem) return problem;
    try {
      await updateDoc(doc(db, 'users', uid), { displayName: name.trim() });
      return null;
    } catch {
      return 'Couldn’t save. Try again.';
    }
  }, [uid]);
  return { rename };
}
