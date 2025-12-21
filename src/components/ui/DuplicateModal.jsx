const DuplicateModal = ({ isOpen, onClose, onOverwrite, onCopy, newTodo }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/20 backdrop-blur-sm animate-in fade-in duration-300">
      <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-2xl max-w-sm w-full p-6 border border-white/20 scale-100 animate-in zoom-in-95 duration-300">
        <div className="flex flex-col items-center text-center gap-4">
          <div className="p-3 bg-amber-100 dark:bg-amber-900/30 text-amber-600 dark:text-amber-500 rounded-full animate-bounce-slow">
            <AlertTriangle size={32} />
          </div>
          
          <div>
            <h3 className="text-lg font-bold text-slate-800 dark:text-slate-100">Duplicate Task Detected</h3>
            <p className="text-sm text-slate-500 dark:text-slate-400 mt-2">
              "<span className="font-semibold text-slate-700 dark:text-slate-300">{newTodo?.text}</span>" is already in your list.
            </p>
          </div>

          <div className="flex flex-col w-full gap-2 mt-2">
            <button
              onClick={onOverwrite}
              className="w-full flex items-center justify-center gap-2 py-3 px-4 bg-indigo-600 hover:bg-indigo-700 active:scale-95 text-white rounded-xl font-semibold transition-all"
            >
              <RefreshCw size={18} />
              Overwrite Existing
            </button>
            
            <button
              onClick={onCopy}
              className="w-full flex items-center justify-center gap-2 py-3 px-4 bg-white dark:bg-slate-700 border border-slate-200 dark:border-slate-600 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-600 active:scale-95 rounded-xl font-semibold transition-all"
            >
              <Copy size={18} />
              Make a Copy
            </button>

            <button
              onClick={onClose}
              className="mt-2 text-sm text-slate-400 hover:text-slate-600 dark:hover:text-slate-300 underline underline-offset-4 transition-colors"
            >
              Cancel
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DuplicateModal;