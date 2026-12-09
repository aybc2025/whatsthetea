import { useEffect, useMemo, useState } from 'react';
import { collection, limit, onSnapshot, orderBy, query } from 'firebase/firestore';
import { db } from '../config/firebase.js';
import { NOW_WINDOW_MS, PAGE_SIZE } from '../config/constants.js';
import { dayKey, dayLabel } from '../lib/time.js';

function toEntry(d) {
  const data = d.data({ serverTimestamps: 'estimate' });
  return { id: d.id, ...data, drankAt: data.drankAt?.toDate?.() ?? new Date() };
}

export function useFeed(enabled) {
  const [count, setCount] = useState(PAGE_SIZE);
  const [state, setState] = useState({ loading: true, error: null, entries: [], hasMore: false });

  useEffect(() => {
    if (!enabled) return undefined;
    const q = query(collection(db, 'entries'), orderBy('drankAt', 'desc'), limit(count + 1));
    return onSnapshot(
      q,
      (snap) => {
        const all = snap.docs.map(toEntry);
        setState({ loading: false, error: null, entries: all.slice(0, count), hasMore: all.length > count });
      },
      () => setState((s) => ({ ...s, loading: false, error: 'Couldn’t load the feed. Check your connection.' })),
    );
  }, [enabled, count]);

  // Re-evaluate "today" and "drinking now" every minute.
  const [tick, setTick] = useState(() => Date.now());
  useEffect(() => {
    const id = setInterval(() => setTick(Date.now()), 60000);
    return () => clearInterval(id);
  }, []);

  const groups = useMemo(() => {
    const now = new Date(tick);
    const out = [];
    for (const e of state.entries) {
      const key = dayKey(e.drankAt);
      const last = out[out.length - 1];
      if (last?.key === key) last.entries.push(e);
      else out.push({ key, label: dayLabel(e.drankAt, now), entries: [e] });
    }
    return out;
  }, [state.entries, tick]);

  const drinkingNow = useMemo(() => {
    const seen = new Set();
    return state.entries.filter((e) => {
      const age = tick - e.drankAt.getTime();
      if (age < 0 || age > NOW_WINDOW_MS || seen.has(e.ownerId)) return false;
      seen.add(e.ownerId);
      return true;
    });
  }, [state.entries, tick]);

  return {
    ...state,
    groups,
    drinkingNow,
    loadMore: () => setCount((c) => c + PAGE_SIZE),
  };
}
