import Avatar from '../ui/Avatar.jsx';
import { KIND_LABEL } from '../../config/constants.js';
import { timeLabel } from '../../lib/time.js';

export default function EntryCard({ entry, ownerName, mine, onEdit }) {
  const content = (
    <>
      <Avatar name={ownerName} tone={mine ? 'me' : 'other'} />
      <div className="min-w-0 flex-1">
        <div className="flex justify-between gap-2 text-meta text-ink-2">
          {mine ? <span className="font-bold text-matcha">You</span> : <span className="truncate">{ownerName}</span>}
          <time dateTime={entry.drankAt.toISOString()} className="shrink-0 whitespace-nowrap">{timeLabel(entry.drankAt)}</time>
        </div>
        <p className="my-0.5 break-words text-title font-bold">{entry.tea}</p>
        <span className="inline-block rounded-full border border-line bg-mist px-2 py-0.5 text-meta font-semibold">
          {KIND_LABEL[entry.kind] ?? 'Other'}
        </span>
        {entry.note && <p className="mt-1.5 whitespace-pre-line break-words text-body" style={{ textWrap: 'pretty' }}>{entry.note}</p>}
      </div>
    </>
  );
  const cls = 'fade-enter flex w-full gap-3 rounded-card border border-line bg-paper px-3.5 py-3 text-left';
  if (!mine) return <article className={cls}>{content}</article>;
  return (
    <button type="button" onClick={() => onEdit(entry)} aria-label={`Edit ${entry.tea}`} className={`press ${cls} hover:border-ink-2`}>
      {content}
    </button>
  );
}
