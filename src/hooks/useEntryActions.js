import { useCallback } from 'react';
import {
  addDoc, collection, deleteDoc, doc, serverTimestamp, Timestamp, updateDoc,
} from 'firebase/firestore';
import { db } from '../config/firebase.js';
import { validateEntry } from '../lib/validate.js';

const ERR = 'Couldn’t save. Check your connection and try again.';

export function useEntryActions(uid) {
  const save = useCallback(async (id, values) => {
    const problem = validateEntry(values);
    if (problem) return problem;
    const data = {
      tea: values.tea.trim(),
      kind: values.kind,
      drankAt: Timestamp.fromDate(values.drankAt),
      note: values.note.trim(),
      updatedAt: serverTimestamp(),
    };
    try {
      if (id) {
        await updateDoc(doc(db, 'entries', id), data);
      } else {
        await addDoc(collection(db, 'entries'), { ...data, ownerId: uid, createdAt: serverTimestamp() });
      }
      return null;
    } catch {
      return ERR;
    }
  }, [uid]);

  const remove = useCallback(async (id) => {
    try {
      await deleteDoc(doc(db, 'entries', id));
      return null;
    } catch {
      return 'Couldn’t delete. Try again.';
    }
  }, []);

  return { save, remove };
}
