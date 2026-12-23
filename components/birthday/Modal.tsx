"use client";

import { X } from "lucide-react";
import { type ReactNode, useEffect, useRef } from "react";

type Props = {
  label: string;
  onClose: () => void;
  children: ReactNode;
  className?: string;
};

/** A native dialog: Escape, focus trapping and focus return come for free. */
export function Modal({ label, onClose, children, className = "" }: Props) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = ref.current;
    dialog?.showModal();
    return () => dialog?.close();
  }, []);

  return (
    <dialog
      ref={ref}
      aria-label={label}
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className={`bg-transparent ${className}`}
    >
      {children}
      <button
        type="button"
        onClick={onClose}
        aria-label="Close"
        className="absolute top-3 right-3 z-10 grid size-11 place-items-center rounded-full bg-burgundy text-cream transition-colors hover:bg-wine"
      >
        <X className="size-5" />
      </button>
    </dialog>
  );
}
