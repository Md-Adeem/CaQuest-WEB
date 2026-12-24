import { useEffect, useId, useRef } from "react";
import { HiX } from "react-icons/hi";

const sizes = { sm: "max-w-md", md: "max-w-lg", lg: "max-w-2xl", xl: "max-w-4xl" };

export default function Modal({ isOpen, onClose, title, children, size = "md" }) {
  const ref = useRef(null);
  const titleId = useId();

  useEffect(() => {
    if (!isOpen) return;
    const dialog = ref.current;
    dialog.showModal();
    return () => dialog.close();
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <dialog ref={ref} className={"cq-surface cq-dialog " + (sizes[size] || sizes.md)} aria-labelledby={titleId}
      onCancel={(event) => { event.preventDefault(); onClose(); }}
      onClick={(event) => { if (event.target === event.currentTarget) onClose(); }}>
      <header>
        <h2 id={titleId}>{title}</h2>
        <button type="button" className="cq-icon-button" aria-label="Close dialog" onClick={onClose}><HiX aria-hidden="true" /></button>
      </header>
      <div className="cq-dialog-content">{children}</div>
    </dialog>
  );
}
