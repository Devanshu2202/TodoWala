import { Mail, X } from "lucide-react";

const Toast = ({ message, visible, onClose }) => {
  if (!visible) return null;
  return (
    <div className="fixed top-4 right-4 z-[100] animate-in slide-in-from-top-4 fade-in duration-300">
      <div className="bg-white dark:bg-slate-800 shadow-2xl rounded-xl border-l-4 border-indigo-500 p-4 flex items-center gap-3 pr-8 relative max-w-sm">
         <div className="bg-indigo-100 dark:bg-indigo-900/30 p-2 rounded-full text-indigo-600 dark:text-indigo-400">
            <Mail size={20} />
         </div>
         <div>
           <h4 className="font-bold text-sm text-slate-800 dark:text-white">Email Notification Sent</h4>
           <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">{message}</p>
         </div>
         <button onClick={onClose} className="absolute top-2 right-2 text-slate-400 hover:text-slate-600">
           <X size={14} />
         </button>
      </div>
    </div>
  );
};

export default Toast;  