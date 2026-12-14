import { Dialog } from "@base-ui/react/dialog";
import type { ReactNode } from "react";
import { CloseIcon } from "./icons";

type FullViewDialogProps = {
  isOpen: boolean;
  onOpenChange: (isOpen: boolean) => void;
  /** Read out by screen readers when the dialog opens. */
  title: string;
  closeLabel: string;
  children: ReactNode;
};

/** Shows something, like a flag or a map, as large as the screen allows, over a dimmed page. */
export const FullViewDialog = ({
  isOpen,
  onOpenChange,
  title,
  closeLabel,
  children,
}: FullViewDialogProps): React.JSX.Element => (
  <Dialog.Root open={isOpen} onOpenChange={onOpenChange}>
    <Dialog.Portal>
      <Dialog.Backdrop className="fixed inset-0 z-20 bg-backdrop backdrop-blur-sm" />
      {/* As big as its content, so a click anywhere beside the content counts as outside and closes the dialog. */}
      <Dialog.Popup className="fixed inset-0 z-30 m-auto size-fit">
        <Dialog.Title className="sr-only">{title}</Dialog.Title>
        {children}
        <Dialog.Close
          aria-label={closeLabel}
          className="absolute -top-12 right-0 cursor-pointer rounded-full border bg-surface p-2 shadow-lg hover:bg-surface-raised"
        >
          <CloseIcon />
        </Dialog.Close>
      </Dialog.Popup>
    </Dialog.Portal>
  </Dialog.Root>
);
