/* c:\Users\devmi\Desktop\TodoWala\src\components\TodoInput.jsx */
import React from "react";
import { Plus, Search, X } from "lucide-react";
import { ShinyButton, SpotlightCard } from "../ui";

 const TodoInput = ({
  inputValue,
  setInputValue,
  handleAddTodo,
  priority,
  setPriority,
  isDarkMode,
  searchTerm,
  setSearchTerm,
  showSuggestions,
  setShowSuggestions,
  searchSuggestions,
  todosCount,
  children, // For ModernDatePicker
}) => {
  return (
    <SpotlightCard
      className={`mb-8 shadow-xl ${
        isDarkMode ? "shadow-black/20" : "shadow-indigo-100/50"
      }`}
    >
      <div className="p-2 backdrop-blur-sm relative z-20">
        <form onSubmit={handleAddTodo} className="flex flex-col gap-2 relative">
          <div className="flex flex-col md:flex-row gap-2">
            <div className="relative flex-grow">
              <input
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                placeholder="Add a new task..."
                className={`w-full pl-4 pr-4 py-4 bg-transparent outline-none font-medium transition-colors ${
                  isDarkMode
                    ? "text-white placeholder:text-slate-500"
                    : "text-slate-700 placeholder:text-slate-400"
                }`}
              />
            </div>

            <div className="flex items-center gap-2 px-2 pb-2 md:pb-0">
              {/* Date Picker passed as child to avoid circular deps or unknown imports */}
              {children}

              <select
                value={priority}
                onChange={(e) => setPriority(e.target.value)}
                className={`h-10 px-3 rounded-lg text-sm font-medium outline-none cursor-pointer border-none transition-colors ${
                  isDarkMode
                    ? "bg-slate-700 text-slate-300 focus:ring-2 focus:ring-indigo-500"
                    : "bg-slate-50 text-slate-600 focus:ring-2 focus:ring-indigo-100"
                }`}
                title="Set Priority"
              >
                <option value="low">Low</option>
                <option value="medium">Medium</option>
                <option value="high">High</option>
              </select>
              <ShinyButton
                onClick={handleAddTodo}
                disabled={!inputValue.trim()}
                className="h-10 px-6 bg-indigo-600 hover:bg-indigo-500 active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed text-white rounded-xl font-semibold transition-all shadow-lg shadow-indigo-500/30 flex items-center justify-center gap-2"
              >
                <Plus size={18} strokeWidth={3} />
                <span className="hidden md:inline">Add</span>
              </ShinyButton>
            </div>
          </div>

          {todosCount > 0 && (
            <div
              className={`relative flex flex-col border-t px-2 ${
                isDarkMode ? "border-slate-700" : "border-slate-100"
              }`}
            >
              <div className="flex items-center py-1">
                <Search
                  size={16}
                  className={`mr-2 ${
                    isDarkMode ? "text-slate-500" : "text-slate-400"
                  }`}
                />
                <input
                  type="text"
                  placeholder="Search tasks..."
                  value={searchTerm}
                  onChange={(e) => {
                    setSearchTerm(e.target.value);
                    setShowSuggestions(true);
                  }}
                  onFocus={() => setShowSuggestions(true)}
                  className={`w-full py-2 bg-transparent outline-none text-sm ${
                    isDarkMode
                      ? "text-slate-300 placeholder:text-slate-600"
                      : "text-slate-600 placeholder:text-slate-400"
                  }`}
                />
                {searchTerm && (
                  <button
                    onClick={() => setSearchTerm("")}
                    type="button"
                    className="text-slate-400 hover:text-indigo-500 hover:rotate-90 transition-transform"
                  >
                    <X size={14} />
                  </button>
                )}
              </div>

              {showSuggestions && searchTerm && searchSuggestions.length > 0 && (
                <div
                  className={`absolute top-full left-0 right-0 mt-2 p-2 rounded-xl shadow-xl border z-50 animate-in slide-in-from-top-2 ${
                    isDarkMode
                      ? "bg-slate-800 border-slate-700"
                      : "bg-white border-slate-100"
                  }`}
                >
                  <p
                    className={`text-[10px] uppercase font-bold px-3 py-1 mb-1 ${
                      isDarkMode ? "text-slate-500" : "text-slate-400"
                    }`}
                  >
                    Suggestions
                  </p>
                  <ul>
                    {searchSuggestions.map((suggestion) => (
                      <li
                        key={suggestion.id}
                        onClick={() => {
                          setSearchTerm(suggestion.text);
                          setShowSuggestions(false);
                        }}
                        className={`px-3 py-2 rounded-lg text-sm cursor-pointer flex items-center justify-between group ${
                          isDarkMode
                            ? "hover:bg-slate-700 text-slate-300"
                            : "hover:bg-slate-50 text-slate-700"
                        }`}
                      >
                        <span>{suggestion.text}</span>
                        <span
                          className={`text-[10px] px-1.5 py-0.5 rounded opacity-0 group-hover:opacity-100 transition-opacity ${
                            suggestion.status === "completed"
                              ? "bg-emerald-100 text-emerald-600"
                              : "bg-indigo-100 text-indigo-600"
                          }`}
                        >
                          {suggestion.status}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          )}
        </form>
      </div>
    </SpotlightCard>
  );
};

export default TodoInput;