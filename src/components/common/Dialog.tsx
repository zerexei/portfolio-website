import { useLayoutEffect, useRef, type ReactNode } from "react";

interface DialogProps {
  title: string;
  onDismiss: () => void;
  children: ReactNode;
  drawer?: boolean;
  onKeyDown?: React.KeyboardEventHandler<HTMLDialogElement>;
}

export function Dialog({ title, onDismiss, children, drawer, onKeyDown }: DialogProps) {
  const ref = useRef<HTMLDialogElement>(null);

  useLayoutEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    const overflow = document.body.style.overflow;
    dialog.showModal();
    document.body.style.overflow = "hidden";
    return () => {
      dialog.close();
      document.body.style.overflow = overflow;
    };
  }, []);

  return (
    <dialog
      ref={ref}
      aria-label={title}
      onKeyDown={onKeyDown}
      onCancel={onDismiss}
      onClick={(event) => {
        if (event.target === event.currentTarget) onDismiss();
      }}
      className={`bg-card text-foreground w-full border border-border backdrop:bg-black/60 overscroll-contain ${
        drawer ? "ml-auto mr-0 h-dvh max-h-dvh max-w-xl overflow-hidden" : "m-auto max-w-5xl rounded-xl"
      }`}
    >
      <div className={drawer ? "flex h-full flex-col" : "p-5 md:p-8 space-y-5 min-h-full"}>{children}</div>
    </dialog>
  );
}
