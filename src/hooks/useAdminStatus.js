import { useEffect, useState } from 'react';
import { callAdmin } from './useAdminApi.js';

// Asks the server whether this user is a site manager. For managers the server
// also creates their member profile on first sign-in. Resolves to
// { checked, isAdmin }; members get a quiet 403 and isAdmin=false.
export function useAdminStatus(user) {
  const [state, setState] = useState({ checked: false, isAdmin: false });

  useEffect(() => {
    if (!user) { setState({ checked: false, isAdmin: false }); return undefined; }
    let live = true;
    callAdmin('whoami')
      .then(() => live && setState({ checked: true, isAdmin: true }))
      .catch(() => live && setState({ checked: true, isAdmin: false }));
    return () => { live = false; };
  }, [user]);

  return state;
}
