const ProgressBar = ({ total, completed, isDarkMode }) => {
  const percentage = total === 0 ? 0 : Math.round((completed / total) * 100);
  
  return (
    <div className="w-full mt-4 animate-in fade-in slide-in-from-top-4 duration-700">
      <div className="flex justify-between items-end mb-1">
        <span className={`text-xs font-bold uppercase tracking-wider ${isDarkMode ? 'text-indigo-400' : 'text-indigo-600'}`}>
          Progress
        </span>
        <span className={`text-xs font-bold ${isDarkMode ? 'text-slate-400' : 'text-slate-500'}`}>
          {percentage}%
        </span>
      </div>
      <div className={`h-2.5 w-full rounded-full overflow-hidden ${isDarkMode ? 'bg-slate-800' : 'bg-slate-200'}`}>
        <div 
          className="h-full bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 transition-all duration-1000 ease-out rounded-full relative"
          style={{ width: `${percentage}%` }}
        >
          <div className="absolute top-0 left-0 bottom-0 right-0 bg-white/20 w-full animate-shimmer"></div>
        </div>
      </div>
    </div>
  );
};

export default ProgressBar;