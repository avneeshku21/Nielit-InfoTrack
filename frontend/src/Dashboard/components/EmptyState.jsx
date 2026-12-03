import React from "react";
import { BookOpen } from "lucide-react";

export default function EmptyState({ icon: Icon = BookOpen, title = "Nothing here yet", description = "Get started by creating your first item.", actionLabel, onAction, secondaryLabel, onSecondary }) {
  return (
    <div className="flex flex-col items-center justify-center py-20 px-6 text-center">
      <div className="flex items-center justify-center w-16 h-16 rounded-2xl bg-indigo-100 dark:bg-indigo-900/30 mb-5">
        <Icon size={28} className="text-indigo-600 dark:text-indigo-400" />
      </div>
      <h3 className="text-base font-semibold text-slate-900 dark:text-white mb-2">{title}</h3>
      <p className="text-sm text-slate-500 dark:text-slate-400 max-w-sm mb-6">{description}</p>
      <div className="flex flex-col sm:flex-row items-center gap-3">
        {actionLabel && (
          <button onClick={onAction} className="btn-primary">{actionLabel}</button>
        )}
        {secondaryLabel && (
          <button onClick={onSecondary} className="text-sm text-indigo-600 dark:text-indigo-400 hover:underline">{secondaryLabel}</button>
        )}
      </div>
    </div>
  );
}

