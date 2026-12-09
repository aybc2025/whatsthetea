import EntryCard from './EntryCard.jsx';

export default function DayGroup({ group, members, myUid, onEdit }) {
  return (
    <section aria-label={group.label} className="mb-2">
      <h2 className="px-4 pb-1.5 pt-1.5 text-meta font-bold text-ink-2">{group.label}</h2>
      <ul className="flex flex-col gap-2.5 px-4">
        {group.entries.map((e) => (
          <li key={e.id}>
            <EntryCard
              entry={e}
              mine={e.ownerId === myUid}
              ownerName={members.get(e.ownerId)?.displayName ?? 'Former member'}
              onEdit={onEdit}
            />
          </li>
        ))}
      </ul>
    </section>
  );
}
