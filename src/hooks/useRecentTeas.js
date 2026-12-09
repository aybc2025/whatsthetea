import { useMemo } from 'react';

// Distinct tea names seen in the feed, the user's own first, for suggestions.
export function useRecentTeas(entries, uid, max = 12) {
  return useMemo(() => {
    const mine = [];
    const others = [];
    const seen = new Set();
    for (const e of entries) {
      const key = e.tea.toLowerCase();
      if (seen.has(key)) continue;
      seen.add(key);
      (e.ownerId === uid ? mine : others).push({ tea: e.tea, kind: e.kind });
    }
    return [...mine, ...others].slice(0, max);
  }, [entries, uid, max]);
}
