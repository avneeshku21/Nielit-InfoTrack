import React, { useEffect } from "react";
import { X, AlertTriangle } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";

export default function ConfirmModal({ isOpen, onClose, onConfirm, title = "Are you sure?", message, confirmLabel = "Delete", confirmVariant = "danger" }) {
  useEffect(() => {
    const handler = (e) => { if (e.key === "Escape") onClose(); };
    if (isOpen) window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[200] flex items-center justify-center p-4">
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={onClose} />
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 8 }}
            animate={{ opacity: 1, scale: 1,    y: 0 }}
            exit  ={{ opacity: 0, scale: 0.95, y: 8 }}
            transition={{ duration: 0.15, ease: "easeOut" }}
            className="relative bg-white dark:bg-slate-900 rounded-2xl shadow-2xl border border-slate-200 dark:border-slate-700 w-full max-w-sm p-6"
          >
            <button onClick={onClose} className="absolute top-4 right-4 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"><X size={16} /></button>
            <div className={`flex items-center justify-center w-12 h-12 rounded-xl mb-4 ${confirmVariant === "danger" ? "bg-red-100 dark:bg-red-900/30" : "bg-indigo-100 dark:bg-indigo-900/30"}`}>
              <AlertTriangle size={22} className={confirmVariant === "danger" ? "text-red-600 dark:text-red-400" : "text-indigo-600 dark:text-indigo-400"} />
            </div>
            <h3 className="text-base font-semibold text-slate-900 dark:text-white mb-2">{title}</h3>
            {message && <p className="text-sm text-slate-500 dark:text-slate-400 mb-5">{message}</p>}
            <div className="flex gap-3">
              <button onClick={onClose} className="btn-ghost flex-1 justify-center">Cancel</button>
              <button onClick={() => { onConfirm(); onClose(); }}
                className={`flex-1 justify-center ${confirmVariant === "danger" ? "btn-danger" : "btn-primary"}`}>
                {confirmLabel}
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

