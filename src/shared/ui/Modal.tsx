import { type ReactNode, useEffect, useId, useRef } from 'react';
import styles from './Modal.module.scss';

type ModalProps = {
  open: boolean;
  title: string;
  onClose: () => void;
  children: ReactNode;
};

/** Native dialog: the browser provides the focus trap, Escape, and focus return. */
export const Modal = ({ open, title, onClose, children }: ModalProps) => {
  const dialog = useRef<HTMLDialogElement>(null);
  const heading = useRef<HTMLHeadingElement>(null);
  const titleId = useId();

  useEffect(() => {
    if (!open) return dialog.current?.close();
    dialog.current?.showModal();
    // Left alone, the browser focuses the first button and scrolls a small screen down to it.
    heading.current?.focus();
  }, [open]);

  return (
    <dialog ref={dialog} aria-labelledby={titleId} className={styles.modal} onClose={onClose}>
      <h2 ref={heading} id={titleId} tabIndex={-1} className={styles.title}>
        {title}
      </h2>
      {children}
    </dialog>
  );
};
