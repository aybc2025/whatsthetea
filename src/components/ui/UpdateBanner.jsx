import { useRegisterSW } from 'virtual:pwa-register/react';

export default function UpdateBanner() {
  const { needRefresh: [needRefresh], updateServiceWorker } = useRegisterSW();
  if (!needRefresh) return null;
  return (
    <div role="status" className="fade-enter fixed inset-x-4 top-3 z-[80] mx-auto flex max-w-md items-center justify-between gap-3 rounded-card bg-ink px-4 py-3 text-paper shadow-sheet">
      <span className="text-body">A new version is ready.</span>
      <button type="button" className="press min-h-11 rounded-input bg-matcha px-4 font-bold" onClick={() => updateServiceWorker(true)}>
        Refresh
      </button>
    </div>
  );
}
