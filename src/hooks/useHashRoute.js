import { useEffect, useState } from 'react';

export function useHashRoute() {
  const read = () => window.location.hash.replace(/^#/, '') || 'feed';
  const [route, setRoute] = useState(read);
  useEffect(() => {
    const on = () => setRoute(read());
    window.addEventListener('hashchange', on);
    return () => window.removeEventListener('hashchange', on);
  }, []);
  const go = (r) => { window.location.hash = r === 'feed' ? '' : r; };
  return [route, go];
}
