import { CupMark } from '../ui/Logo.jsx';

export default function EmptyFeed() {
  return (
    <div className="flex flex-1 flex-col items-center justify-center px-10 py-24 text-center text-ink-2">
      <CupMark size={64} muted />
      <p className="mb-1 mt-3.5 text-title font-bold text-ink">No tea yet</p>
      <p>Be the first to log a cup.</p>
    </div>
  );
}
