import { Archive, Search, Sparkles, Trophy } from "lucide-react";

const EmptyState = ({ type, isDarkMode, isSearchActive }) => {
  const content = {
    active: { icon: Sparkles, text: "All caught up! Time to relax.", color: isDarkMode ? "text-amber-400/80" : "text-amber-400" },
    completed: { icon: Trophy, text: "No completed tasks yet. Go for the gold!", color: isDarkMode ? "text-emerald-400/80" : "text-emerald-400" },
    archived: { icon: Archive, text: "The archives are empty.", color: isDarkMode ? "text-slate-600" : "text-slate-300" },
    search: { icon: Search, text: "No tasks found matching your search.", color: isDarkMode ? "text-indigo-400/80" : "text-indigo-400" }
  };

  const activeContent = isSearchActive ? content.search : (content[type] || content.active);
  const { icon: Icon, text, color } = activeContent;

  return (
    <div className="flex flex-col items-center justify-center py-16 text-center animate-in fade-in zoom-in duration-500">
      <div className={`mb-4 p-4 rounded-full shadow-sm animate-bounce-slow ${isDarkMode ? 'bg-slate-800/50' : 'bg-white'} ${color}`}>
        <Icon size={48} />
      </div>
      <p className={`font-medium ${isDarkMode ? 'text-slate-500' : 'text-slate-400'}`}>{text}</p>
    </div>
  );
};

export default EmptyState;