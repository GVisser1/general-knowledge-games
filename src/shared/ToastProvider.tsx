import { Toast } from "@base-ui/react/toast";
import type { ReactNode } from "react";

/** Short, so a run of quick rounds doesn't leave a toast behind on the next ones. */
export const TOAST_TIMEOUT_MS = 2000;

type ToastProviderProps = {
  children: ReactNode;
};

const ToastList = (): React.JSX.Element[] => {
  const { toasts } = Toast.useToastManager();
  return toasts.map((toast) => (
    <Toast.Root
      key={toast.id}
      toast={toast}
      className="absolute bottom-0 left-1/2 flex w-max max-w-[calc(100vw-2rem)] -translate-x-1/2 items-center gap-3 rounded-3xl border bg-success-subtle px-4 py-2 shadow-md transition-[opacity,translate] duration-200 data-ending-style:translate-y-2 data-ending-style:opacity-0 data-limited:opacity-0 data-starting-style:translate-y-2 data-starting-style:opacity-0 data-[type=error]:bg-danger-subtle"
    >
      <Toast.Title className="font-medium" />
      <Toast.Description className="font-heading text-heading" />
    </Toast.Root>
  ));
};

/**
 * Shows short messages at the bottom of the screen, one at a time; add them with `Toast.useToastManager`, with `type`
 * "error" for bad news.
 */
export const ToastProvider = ({ children }: ToastProviderProps): React.JSX.Element => (
  <Toast.Provider timeout={TOAST_TIMEOUT_MS} limit={1}>
    {children}
    <Toast.Portal>
      <Toast.Viewport className="fixed bottom-6 left-1/2 z-50 h-0 w-0">
        <ToastList />
      </Toast.Viewport>
    </Toast.Portal>
  </Toast.Provider>
);
