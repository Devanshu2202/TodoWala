import { AlertCircle, Archive, CalendarIcon, CheckCircle, Circle, Edit3, GripVertical, Hourglass, Trash2, Undo2 } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import TiltCard from "./TiltCard";

const TodoItem = ({ 
  todo, 
  index, 
  toggleComplete, 
  deleteTodo, 
  archiveTodo,
  updateTodoText,
  onDragStart, 
  onDragEnter, 
  onDragEnd, 
  isDragging,
  isDarkMode
}) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editText, setEditText] = useState(todo.text);
  const [timeLeft, setTimeLeft] = useState(null);
  const inputRef = useRef(null);

  useEffect(() => {
    if (isEditing && inputRef.current) {
      inputRef.current.focus();
    }
  }, [isEditing]);

  // Countdown Timer Logic
  useEffect(() => {
    if (!todo.dueDate || todo.status !== 'active') {
      // setTimeLeft(null);
      return;
    }

    const calculateTimeLeft = () => {
      const difference = new Date(todo.dueDate) - new Date();
      
      if (difference <= 0) {
        return { expired: true };
      }

      return {
        days: Math.floor(difference / (1000 * 60 * 60 * 24)),
        hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
        minutes: Math.floor((difference / 1000 / 60) % 60),
        seconds: Math.floor((difference / 1000) % 60),
        expired: false
      };
    };

    // Initial calculation
    // setTimeLeft(calculateTimeLeft());

    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft());
    }, 1000);

    return () => clearInterval(timer);
  }, [todo.dueDate, todo.status]);


  const handleSave = () => {
    if (editText.trim()) {
      updateTodoText(todo.id, editText);
    } else {
      setEditText(todo.text);
    }
    setIsEditing(false);
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') handleSave();
    if (e.key === 'Escape') {
      setEditText(todo.text);
      setIsEditing(false);
    }
  };

  const isCompleted = todo.status === 'completed';
  const isArchived = todo.status === 'archived';

  // Determine overdue status based on calculation or simple date comparison
  const isOverdue = timeLeft?.expired || (todo.dueDate && new Date(todo.dueDate) < new Date() && !isCompleted && !isArchived);

  let baseClasses = "group relative flex items-center gap-3 p-4 mb-3 rounded-xl border transition-all duration-300 ease-spring";
  
  if (isDragging) {
    baseClasses += isDarkMode 
      ? " opacity-50 scale-95 border-dashed border-indigo-400 bg-indigo-900/30"
      : " opacity-50 scale-95 border-dashed border-indigo-400 bg-indigo-50";
  } else if (isCompleted) {
    baseClasses += isDarkMode
      ? " bg-emerald-900/10 border-emerald-900/30 opacity-60"
      : " bg-emerald-50/50 border-emerald-100 opacity-75";
  } else if (isArchived) {
    baseClasses += isDarkMode
      ? " bg-slate-800/50 border-slate-700 opacity-50 grayscale"
      : " bg-gray-50 border-gray-200 opacity-60 grayscale";
  } else if (isOverdue) {
    baseClasses += isDarkMode
      ? " bg-rose-900/10 border-rose-500/50 shadow-sm text-slate-200"
      : " bg-rose-50 border-rose-200 shadow-sm border-rose-300 text-slate-700";
  } else {
    baseClasses += isDarkMode
      ? " bg-slate-800/80 border-slate-700 shadow-sm border-indigo-500/50 text-slate-200"
      : " bg-white border-white shadow-sm border-indigo-100 text-slate-700";
  }

  // Wrap content in TiltCard if active
  const content = (
    <div
      draggable={!isArchived && !isEditing}
      onDragStart={(e) => onDragStart(e, index)}
      onDragEnter={(e) => onDragEnter(e, index)}
      onDragEnd={onDragEnd}
      className={baseClasses}
    >
      {/* Drag Handle */}
      {!isArchived && !isEditing && (
        <div className={`cursor-grab active:cursor-grabbing transition-colors ${isDarkMode ? 'text-slate-600 hover:text-indigo-400' : 'text-gray-300 hover:text-indigo-400'}`}>
          <GripVertical size={20} />
        </div>
      )}

      {/* Checkbox / Status Toggle */}
      <button 
        onClick={() => toggleComplete(todo.id)}
        className={`flex-shrink-0 transition-all duration-300 hover:scale-110 active:scale-90 ${
          isCompleted 
            ? 'text-emerald-500 scale-110' 
            : (isDarkMode ? 'text-slate-600 hover:text-indigo-400' : 'text-gray-300 hover:text-indigo-500')
        }`}
      >
        {isCompleted 
          ? <CheckCircle size={24} weight="fill" className="animate-pop" /> 
          : <Circle size={24} />
        }
      </button>

      {/* Text Content */}
      <div className="flex-grow min-w-0" onDoubleClick={() => !isArchived && !isCompleted && setIsEditing(true)}>
        {isEditing ? (
          <input
            ref={inputRef}
            value={editText}
            onChange={(e) => setEditText(e.target.value)}
            onBlur={handleSave}
            onKeyDown={handleKeyDown}
            className={`w-full bg-transparent outline-none border-b-2 ${isDarkMode ? 'border-indigo-500 text-white' : 'border-indigo-500 text-slate-800'} font-medium pb-1`}
          />
        ) : (
          <>
            <p className={`text-base font-medium truncate transition-all duration-300 select-none ${
              isCompleted 
                ? 'line-through text-gray-400' 
                : (isDarkMode ? 'text-slate-200' : 'text-slate-700')
            }`}>
              {todo.text}
            </p>
            <div className="flex flex-wrap items-center gap-2 mt-1">
               {/* Metadata Row */}
               <span className={`text-xs flex items-center gap-1 ${isDarkMode ? 'text-slate-600' : 'text-gray-400'}`} title="Created Date">
                 <CalendarIcon size={10} />
                 {new Date(todo.id).toLocaleDateString(undefined, { month: 'short', day: 'numeric' })}
               </span>

                {/* Priority Badge */}
               <span className={`text-[10px] px-2 py-0.5 rounded-full uppercase tracking-wider font-bold ${
                 todo.priority === 'high' ? 'bg-rose-500/10 text-rose-500' : 
                 todo.priority === 'medium' ? 'bg-amber-500/10 text-amber-500' : 
                 'bg-blue-500/10 text-blue-500'
               }`}>
                 {todo.priority}
               </span>

               {/* Countdown Timer / Due Date Display */}
               {todo.dueDate && !isCompleted && !isArchived && (
                 <div className={`flex items-center gap-1.5 px-2 py-0.5 rounded-full text-[10px] font-mono font-medium border ${
                    isOverdue 
                      ? 'bg-rose-500/10 border-rose-500/20 text-rose-500' 
                      : (isDarkMode ? 'bg-indigo-500/10 border-indigo-500/20 text-indigo-400' : 'bg-indigo-50 border-indigo-100 text-indigo-600')
                 }`}>
                   {isOverdue ? (
                     <>
                        <AlertCircle size={10} className="animate-pulse" />
                        <span className="uppercase font-bold">Overdue</span>
                     </>
                   ) : timeLeft ? (
                     <>
                        <Hourglass size={10} className="animate-spin-slow" />
                        <span>
                          {timeLeft.days > 0 && `${timeLeft.days}d `}
                          {timeLeft.hours}h {timeLeft.minutes}m {timeLeft.seconds}s
                        </span>
                     </>
                   ) : (
                     <span>Loading...</span>
                   )}
                 </div>
               )}
            </div>
          </>
        )}
      </div>

      {/* Actions */}
      <div className={`flex items-center gap-1 transition-all duration-200 ${isEditing ? 'opacity-0' : 'opacity-0 group-hover:opacity-100'} ${isDarkMode ? 'text-slate-500' : 'text-gray-400'}`}>
        {!isArchived && !isCompleted && (
           <button 
             onClick={() => setIsEditing(true)}
             className="p-2 rounded-lg hover:bg-indigo-500/10 hover:text-indigo-500 hover:scale-110 active:scale-90 transition-all"
             title="Edit (Double Click)"
           >
             <Edit3 size={16} />
           </button>
        )}
        {!isArchived && (
          <button 
            onClick={() => archiveTodo(todo.id)}
            className="p-2 rounded-lg hover:bg-amber-500/10 hover:text-amber-500 hover:scale-110 active:scale-90 transition-all"
            title="Archive"
          >
            <Archive size={16} />
          </button>
        )}
        {isArchived && (
           <button 
           onClick={() => archiveTodo(todo.id)}
           className="p-2 rounded-lg hover:bg-blue-500/10 hover:text-blue-500 hover:scale-110 active:scale-90 transition-all"
           title="Unarchive"
         >
           <Undo2 size={16} />
         </button>
        )}
        <button 
          onClick={() => deleteTodo(todo.id)}
          className="p-2 rounded-lg hover:bg-rose-500/10 hover:text-rose-500 hover:scale-110 active:scale-90 hover:animate-shake transition-all"
          title="Delete"
        >
          <Trash2 size={16} />
        </button>
      </div>
    </div>
  );

  return (
    <div className="animate-slide-up">
       <TiltCard className="h-full">
         {content}
       </TiltCard>
    </div>
  );
};
export default TodoItem