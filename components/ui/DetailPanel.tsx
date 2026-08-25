"use client";

import { useEffect, useRef, useSyncExternalStore, type ReactNode } from "react";
import { createPortal } from "react-dom";

/** Client-only flag, without a setState-in-effect round trip. */
const noopSubscribe = () => () => {};
function useMounted() {
  return useSyncExternalStore(
    noopSubscribe,
    () => true,
    () => false,
  );
}

/**
 * Shared slide-in overlay used by the Work, Services and Agentic AI screens.
 * Always mounted (visibility is purely CSS-driven by `open`) so the
 * open/close transition can animate both ways.
 *
 * Rendered through a portal to `document.body`: `.screen-pane` sets
 * `transform` and `filter` for the screen transition, and either property
 * makes an ancestor the containing block for `position: fixed` descendants
 * while also trapping them in its stacking context. Inside the pane this
 * panel could never cover the fixed navbar — its header collided with the
 * nav links instead. At body level it behaves like the modal it is.
 */
export function DetailPanel({
  open,
  onClose,
  eyebrow,
  title,
  closeLabel,
  children,
}: {
  open: boolean;
  onClose: () => void;
  eyebrow?: string;
  title: string;
  closeLabel: string;
  children: ReactNode;
}) {
  const mounted = useMounted();
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const triggerRef = useRef<HTMLElement | null>(null);

  // Focus must leave the panel *before* it goes inert/aria-hidden, not after —
  // otherwise the browser briefly has aria-hidden wrapping the focused
  // element and logs an accessibility warning. So every close path moves
  // focus back to the trigger synchronously, then flips `open`. Safari
  // doesn't focus buttons on click, so the "trigger" it captured can be
  // stale (still `<body>`) — in that case just blur out of the panel
  // instead of focusing something that was never really the trigger.
  const requestClose = () => {
    const trigger = triggerRef.current;
    if (trigger && trigger !== document.body && document.contains(trigger)) {
      trigger.focus();
    } else if (document.activeElement instanceof HTMLElement) {
      document.activeElement.blur();
    }
    onClose();
  };

  useEffect(() => {
    if (!open) return;

    triggerRef.current = document.activeElement as HTMLElement | null;
    closeBtnRef.current?.focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") requestClose();
    };
    document.addEventListener("keydown", onKey);

    return () => {
      document.removeEventListener("keydown", onKey);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);

  if (!mounted) return null;

  return createPortal(
    // `inert` is what actually takes the closed panel out of the tab order and
    // the a11y tree — without it the off-screen panel stayed reachable by Tab.
    <div
      inert={!open}
      className={`fixed inset-0 z-[90] ${open ? "" : "pointer-events-none"}`}
    >
      <div
        onClick={requestClose}
        className={`bg-ink/80 absolute inset-0 backdrop-blur-[2px] transition-opacity duration-500 ease-[var(--ease-krama)] ${
          open ? "opacity-100" : "opacity-0"
        }`}
      />
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="detail-panel-title"
        className={`bg-ink-raised border-ink-line absolute inset-y-0 right-0 flex w-full flex-col border-l transition-transform duration-500 ease-[var(--ease-krama)] sm:max-w-[480px] ${
          open ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="border-ink-line flex min-h-[var(--nav-h)] shrink-0 items-center gap-4 border-b px-6 md:px-10">
          {eyebrow && (
            <span className="text-gold font-mono text-[0.7rem] tracking-[0.25em] uppercase">
              {eyebrow}
            </span>
          )}
          <button
            ref={closeBtnRef}
            type="button"
            onClick={requestClose}
            className="text-ivory-dim hover:text-ivory -mr-2 ml-auto flex min-h-11 items-center px-2 font-mono text-[0.72rem] tracking-[0.2em] uppercase transition-colors"
          >
            {closeLabel}
          </button>
        </div>
        <div className="flex-1 overflow-y-auto px-6 pt-7 pb-10 md:px-10">
          <h3
            id="detail-panel-title"
            className="text-ivory text-2xl font-medium tracking-tight md:text-3xl"
          >
            {title}
          </h3>
          <div className="mt-6">{children}</div>
        </div>
      </div>
    </div>,
    document.body,
  );
}
