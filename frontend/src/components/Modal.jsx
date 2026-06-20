import { X } from 'lucide-react';

export default function Modal({ open, title, children, onClose, width = 'max-w-3xl' }) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/55 p-4 backdrop-blur-sm">
      <div className={`panel max-h-[92vh] w-full ${width} overflow-hidden`}>
        <div className="flex items-center justify-between border-b border-slate-200 px-5 py-4 dark:border-slate-800">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white">{title}</h2>
          <button className="toolbar-button" onClick={onClose} aria-label="Close">
            <X size={18} />
          </button>
        </div>
        <div className="max-h-[calc(92vh-76px)] overflow-y-auto p-5">{children}</div>
      </div>
    </div>
  );
}
