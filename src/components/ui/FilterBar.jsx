import { Trash2 } from "lucide-react";

 const FilterBar = ({
    filter,
    setFilter,
    isDarkMode,
    filteredCount,
    clearCompleted,
  }) => {
    return (
      <div className="flex flex-col sm:flex-row justify-between items-center mb-6 gap-4">
        <div
          className={`p-1 rounded-xl flex gap-1 shadow-sm border backdrop-blur-md ${
            isDarkMode
              ? "bg-slate-800/40 border-slate-700"
              : "bg-white/60 border-white/50"
          }`}
        >
          {["active", "completed", "archived"].map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`
                px-4 py-2 rounded-lg text-sm font-semibold capitalize transition-all duration-200 active:scale-95
                ${
                  filter === f
                    ? isDarkMode
                      ? "bg-slate-700 text-indigo-400 shadow-sm"
                      : "bg-white text-indigo-600 shadow-sm"
                    : isDarkMode
                    ? "text-slate-400 hover:text-slate-200 hover:bg-slate-700/50"
                    : "text-slate-500 hover:text-slate-700 hover:bg-white/50"
                }
              `}
            >
              {f}
            </button>
          ))}
        </div>
  
        {filter === "completed" && filteredCount > 0 && (
          <button
            onClick={clearCompleted}
            className="text-xs text-rose-500 hover:text-rose-600 font-medium flex items-center gap-1 px-3 py-1.5 rounded-lg hover:bg-rose-500/10 active:scale-95 transition-all"
          >
            <Trash2 size={12} /> Clear Completed
          </button>
        )}
      </div>
    );
  };

  export default FilterBar