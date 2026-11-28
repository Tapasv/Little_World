import { useEffect } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion } from 'framer-motion';

// Rendered into <body> so no section's stacking context can sit on top of it.
export default function Overlay({ open, onClose, className = '', children }) {
  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => e.key === 'Escape' && onClose?.();
    document.body.style.overflow = 'hidden';
    document.body.classList.add('overlay-open');
    window.addEventListener('keydown', onKey);
    return () => { document.body.style.overflow = ''; document.body.classList.remove('overlay-open'); window.removeEventListener('keydown', onKey); };
  }, [open, onClose]);
  return createPortal(
    <AnimatePresence>
      {open && (
        <motion.div
          className={`fixed inset-0 z-[80] overflow-y-auto overscroll-contain ${className}`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5 }}
          role="dialog"
          aria-modal="true"
        >
          {children}
        </motion.div>
      )}
    </AnimatePresence>,
    document.body,
  );
}