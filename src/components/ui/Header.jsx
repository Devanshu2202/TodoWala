import { AlertCircle, Layout, Moon, Settings, Sun } from "lucide-react";
import ProgressBar from "./ProgressBar";

const Header = ({ activeCount, totalCount, completedCount, overdueCount, isDarkMode, toggleTheme, onOpenSettings }) => (
  <header className="mb-8">
    <div className="flex items-center justify-between mb-4">
      <div className="flex items-center gap-3">
        <div className={`p-2.5 rounded-xl shadow-lg transform transition-transform hover:rotate-6 hover:scale-105 ${isDarkMode ? 'bg-indigo-500 shadow-indigo-500/20' : 'bg-indigo-600 shadow-indigo-200'}`}>
          <Layout className="text-white" size={24} />
        </div>
        <div>
            <h1 className={`text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r tracking-tight ${isDarkMode ? 'from-indigo-400 to-violet-400' : 'from-indigo-600 to-violet-600'}`}>
            TodoWala
            </h1>
        </div>
      </div>
      
      <div className="flex gap-2">
        <button 
          onClick={onOpenSettings}
          className={`p-3 rounded-full transition-all duration-300 hover:rotate-90 ${
              isDarkMode 
              ? 'bg-slate-800 text-slate-400 hover:text-indigo-400 shadow-lg shadow-black/20' 
              : 'bg-white text-slate-600 hover:text-indigo-600 shadow-sm border border-slate-100'
          }`}
          title="Settings"
        >
          <Settings size={20} />
        </button>
        <button 
          onClick={toggleTheme}
          className={`p-3 rounded-full transition-all duration-300 hover:rotate-12 ${
              isDarkMode 
              ? 'bg-slate-800 text-amber-400 hover:bg-slate-700 shadow-lg shadow-black/20' 
              : 'bg-white text-slate-600 hover:bg-slate-50 shadow-sm border border-slate-100'
          }`}
          title="Toggle Theme"
        >
          {isDarkMode ? <Sun size={20} /> : <Moon size={20} />}
        </button>
      </div>
    </div>
    
    <div className="flex flex-wrap justify-between items-end gap-2">
        <p className={`pl-1 ${isDarkMode ? 'text-slate-400' : 'text-slate-500'}`}>
            Organize your chaos, one task at a time.
        </p>
        <div className="flex gap-2">
            {overdueCount > 0 && (
                <div className="text-xs font-bold px-3 py-1.5 rounded-full border bg-rose-50 border-rose-100 text-rose-600 shadow-sm flex items-center gap-1 animate-pulse">
                    <AlertCircle size={12} /> {overdueCount} Overdue
                </div>
            )}
            <div className={`text-xs font-bold px-3 py-1.5 rounded-full border ${
                isDarkMode 
                ? 'bg-slate-800 border-slate-700 text-indigo-400' 
                : 'bg-white border-slate-100 text-indigo-600 shadow-sm'
            }`}>
                {activeCount} Pending
            </div>
        </div>
    </div>
    
    {/* Animated Progress Bar */}
    <ProgressBar total={totalCount} completed={completedCount} isDarkMode={isDarkMode} />
  </header>
);

export default Header;