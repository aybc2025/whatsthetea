import Avatar from '../ui/Avatar.jsx';

export default function NowDrinkingStrip({ entries, members, myUid }) {
  if (!entries.length) return null;
  return (
    <section aria-label="Drinking now" className="mx-4 mb-4 rounded-card bg-ink px-4 py-3.5 text-paper">
      <h2 className="text-meta font-semibold opacity-80">Drinking now</h2>
      <ul className="-mx-1 mt-2.5 flex gap-2 overflow-x-auto px-1 pb-0.5">
        {entries.map((e) => {
          const real = members.get(e.ownerId)?.displayName ?? 'Someone';
          const name = e.ownerId === myUid ? 'You' : real;
          return (
            <li key={e.id} className="flex shrink-0 items-center gap-2 rounded-full bg-ink-3 py-1.5 pl-1.5 pr-3 text-meta">
              <Avatar name={real} tone="warm" size={24} />
              <span>{name} · {e.tea}</span>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
