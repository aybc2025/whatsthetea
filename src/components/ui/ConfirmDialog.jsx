import * as Dialog from '@radix-ui/react-dialog';
import Button from './Button.jsx';

export default function ConfirmDialog({ open, onOpenChange, title, body, confirmLabel, onConfirm, busy }) {
  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <Dialog.Portal>
        <Dialog.Overlay className="scrim fixed inset-0 z-[60] bg-scrim" />
        <Dialog.Content className="dialog fixed left-1/2 top-1/2 z-[70] w-[calc(100%-40px)] max-w-sm -translate-x-1/2 -translate-y-1/2 rounded-card bg-paper p-5 shadow-sheet">
          <Dialog.Title className="font-display text-title font-bold">{title}</Dialog.Title>
          <Dialog.Description className="mt-1.5 text-body text-ink-2">{body}</Dialog.Description>
          <div className="mt-5 flex justify-end gap-2">
            <Dialog.Close asChild><Button variant="secondary">Cancel</Button></Dialog.Close>
            <Button variant="dangerSolid" onClick={onConfirm} disabled={busy}>{confirmLabel}</Button>
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
