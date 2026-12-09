import * as Dialog from '@radix-ui/react-dialog';

// Bottom sheet built on Radix Dialog (focus trap, Escape, scroll lock).
export default function Sheet({ open, onOpenChange, title, children, autoFocus = true }) {
  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <Dialog.Portal>
        <Dialog.Overlay className="scrim fixed inset-0 z-40 bg-scrim" />
        <Dialog.Content
          aria-describedby={undefined}
          onOpenAutoFocus={autoFocus ? undefined : (e) => { e.preventDefault(); e.currentTarget.focus(); }}
          tabIndex={-1}
          className="sheet fixed inset-x-0 bottom-0 z-50 mx-auto max-h-[92dvh] w-full max-w-lg overflow-y-auto rounded-t-sheet outline-none bg-paper px-5 pt-2.5 shadow-sheet"
          style={{ paddingBottom: 'max(24px, env(safe-area-inset-bottom))' }}
        >
          <div className="mx-auto mb-3.5 h-1.5 w-10 rounded-full bg-line" aria-hidden="true" />
          <Dialog.Title className="mb-4 font-display text-heading font-bold">{title}</Dialog.Title>
          {children}
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
