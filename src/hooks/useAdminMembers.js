import { useCallback, useEffect, useState } from 'react';
import { callAdmin } from './useAdminApi.js';

export function useAdminMembers() {
  const [state, setState] = useState({ loading: true, error: null, members: [] });

  const reload = useCallback(async () => {
    try {
      const { members } = await callAdmin('list');
      setState({ loading: false, error: null, members });
    } catch (e) {
      setState((s) => ({ ...s, loading: false, error: e.message }));
    }
  }, []);

  useEffect(() => { reload(); }, [reload]);

  // Each action returns an error message, or null on success.
  const run = useCallback(async (action, payload) => {
    try {
      await callAdmin(action, payload);
      await reload();
      return null;
    } catch (e) {
      return e.message;
    }
  }, [reload]);

  return {
    ...state,
    reload,
    create: (p) => run('create', p),
    setPassword: (uid, password) => run('setPassword', { uid, password }),
    rename: (uid, displayName) => run('rename', { uid, displayName }),
    remove: (uid) => run('delete', { uid }),
  };
}
