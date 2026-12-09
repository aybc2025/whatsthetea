import { useEffect, useState } from 'react';
import { collection, onSnapshot } from 'firebase/firestore';
import { db } from '../config/firebase.js';

// Live map of uid -> { username, displayName } for the whole (small) group.
// status: 'loading' | 'ready' | 'noAccess' (signed in but no member profile).
export function useMembers(user, enabled) {
  const [state, setState] = useState({ status: 'loading', members: new Map() });

  useEffect(() => {
    if (!user || !enabled) return undefined;
    setState({ status: 'loading', members: new Map() });
    return onSnapshot(
      collection(db, 'users'),
      (snap) => setState({
        status: 'ready',
        members: new Map(snap.docs.map((d) => [d.id, d.data()])),
      }),
      (err) => setState({
        status: err.code === 'permission-denied' ? 'noAccess' : 'error',
        members: new Map(),
      }),
    );
  }, [user, enabled]);

  const me = user ? state.members.get(user.uid) : undefined;
  const status = state.status === 'ready' && !me ? 'noAccess' : state.status;
  return { status, members: state.members, me };
}
