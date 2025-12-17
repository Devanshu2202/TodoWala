import React, { useState, useEffect, useRef } from 'react';
import { 
  Plus, 
  Trash2, 
  Archive, 
  CheckCircle, 
  Circle, 
  GripVertical, 
  Undo2, 
  Calendar as CalendarIcon,
  Sparkles,
  Layout,
  Moon,
  Sun,
  Search,
  X,
  Edit3,
  AlertTriangle,
  Copy,
  RefreshCw,
  Clock,
  AlertCircle,
  Trophy,
  Hourglass,
  ChevronLeft,
  ChevronRight,
  CalendarDays,
  Settings,
  Mail,
  Bell
} from 'lucide-react';

/**
 * --- CUSTOM HOOKS ---
 */

const useStickyState = (defaultValue, key) => {
  const [value, setValue] = useState(() => {
    try {
      const stickyValue = window.localStorage.getItem(key);
      return stickyValue !== null ? JSON.parse(stickyValue) : defaultValue;
    } catch  {
      return defaultValue;
    }
  });

  useEffect(() => {
    window.localStorage.setItem(key, JSON.stringify(value));
  }, [key, value]);

  return [value, setValue];
};

const useDebounce = (value, delay) => {
  const [debouncedValue, setDebouncedValue] = useState(value);

  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedValue(value);
    }, delay);

    return () => {
      clearTimeout(handler);
    };
  }, [value, delay]);

  return debouncedValue;
};

const useClickOutside = (ref, handler) => {
  useEffect(() => {
    const listener = (event) => {
      if (!ref.current || ref.current.contains(event.target)) {
        return;
      }
      handler(event);
    };
    document.addEventListener("mousedown", listener);
    document.addEventListener("touchstart", listener);
    return () => {
      document.removeEventListener("mousedown", listener);
      document.removeEventListener("touchstart", listener);
    };
  }, [ref, handler]);
};

/**
 * --- ANIMATION COMPONENTS (React Bits Style) ---
 */

const TiltCard = ({ children, className }) => {
  const ref = useRef(null);
  const [rotation, setRotation] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);

  const handleMouseMove = (e) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;
    const xPct = mouseX / width - 0.5;
    const yPct = mouseY / height - 0.5;
    setRotation({ x: yPct * -5, y: xPct * 5 }); 
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    setRotation({ x: 0, y: 0 });
  };

  return (
    <div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={handleMouseLeave}
      style={{
        transform: isHovered 
          ? `perspective(1000px) rotateX(${rotation.x}deg) rotateY(${rotation.y}deg) scale3d(1.02, 1.02, 1.02)` 
          : 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)',
        transition: 'transform 0.1s ease-out'
      }}
      className={className}
    >
      {children}
    </div>
  );
};

const SpotlightCard = ({ children, className = "", spotlightColor = "rgba(99, 102, 241, 0.25)" }) => {
  const divRef = useRef(null);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [opacity, setOpacity] = useState(0);

  const handleMouseMove = (e) => {
    if (!divRef.current) return;
    const div = divRef.current;
    const rect = div.getBoundingClientRect();
    setPosition({ x: e.clientX - rect.left, y: e.clientY - rect.top });
  };

  const handleMouseEnter = () => setOpacity(1);
  const handleMouseLeave = () => setOpacity(0);

  return (
    <div
      ref={divRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      className={`relative rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 ${className}`}
    >
      <div className="pointer-events-none absolute inset-0 overflow-hidden rounded-2xl">
          <div
            className="absolute -inset-px opacity-0 transition duration-300"
            style={{
              opacity,
              background: `radial-gradient(600px circle at ${position.x}px ${position.y}px, ${spotlightColor}, transparent 40%)`,
            }}
          />
      </div>
      <div className="relative h-full">{children}</div>
    </div>
  );
};

const ShinyButton = ({ onClick, disabled, children, className }) => {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={`relative overflow-hidden group ${className}`}
    >
      <span className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/40 to-transparent -translate-x-full group-hover:animate-shine" />
      {children}
    </button>
  );
};

/**
 * --- CUSTOM MODERN DATE PICKER ---
 */

const ModernDatePicker = ({ value, onChange, isDarkMode }) => {
  const [isOpen, setIsOpen] = useState(false);
  const ref = useRef(null);
  const [viewDate, setViewDate] = useState(new Date()); 
  const selectedDate = value ? new Date(value) : null;

  useClickOutside(ref, () => setIsOpen(false));

  const months = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

  const getDaysInMonth = (year, month) => new Date(year, month + 1, 0).getDate();
  const getFirstDayOfMonth = (year, month) => new Date(year, month, 1).getDay();

  const handleDateClick = (day) => {
    const newDate = new Date(viewDate.getFullYear(), viewDate.getMonth(), day);
    if (selectedDate) {
      newDate.setHours(selectedDate.getHours());
      newDate.setMinutes(selectedDate.getMinutes());
    } else {
      newDate.setHours(12, 0);
    }
    onChange(newDate.toISOString());
  };

  const handleTimeChange = (type, val) => {
    if (!selectedDate) return;
    const newDate = new Date(selectedDate);
    if (type === 'hours') newDate.setHours(parseInt(val));
    if (type === 'minutes') newDate.setMinutes(parseInt(val));
    onChange(newDate.toISOString());
  };

  const changeMonth = (delta) => {
    setViewDate(new Date(viewDate.getFullYear(), viewDate.getMonth() + delta, 1));
  };

  const daysInMonth = getDaysInMonth(viewDate.getFullYear(), viewDate.getMonth());
  const firstDay = getFirstDayOfMonth(viewDate.getFullYear(), viewDate.getMonth());
  const days = [];
  for (let i = 0; i < firstDay; i++) days.push(null);
  for (let i = 1; i <= daysInMonth; i++) days.push(i);

  const displayValue = selectedDate 
    ? selectedDate.toLocaleString('en-US', { month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit' }) 
    : '';

  return (
    <div className="relative" ref={ref}>
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className={`h-10 px-3 rounded-lg text-sm font-medium flex items-center gap-2 transition-all ${
          isDarkMode 
            ? 'bg-slate-700 text-slate-200 hover:bg-slate-600' 
            : 'bg-slate-50 text-slate-600 hover:bg-slate-100'
        } ${isOpen ? 'ring-2 ring-indigo-500' : ''}`}
      >
        <CalendarDays size={16} className={selectedDate ? 'text-indigo-500' : 'text-slate-400'} />
        {displayValue || "Set Date"}
      </button>

      {isOpen && (
        <div className={`absolute top-full left-0 mt-2 z-50 p-4 rounded-2xl shadow-2xl border w-[300px] animate-in zoom-in-95 duration-200 ${
          isDarkMode ? 'bg-slate-800 border-slate-700' : 'bg-white border-slate-200'
        }`}>
          <div className="flex items-center justify-between mb-4">
            <button type="button" onClick={() => changeMonth(-1)} className={`p-1 rounded-full hover:bg-slate-100 dark:hover:bg-slate-700`}>
              <ChevronLeft size={20} className={isDarkMode ? 'text-slate-300' : 'text-slate-600'} />
            </button>
            <span className={`font-bold ${isDarkMode ? 'text-slate-200' : 'text-slate-700'}`}>
              {months[viewDate.getMonth()]} {viewDate.getFullYear()}
            </span>
            <button type="button" onClick={() => changeMonth(1)} className={`p-1 rounded-full hover:bg-slate-100 dark:hover:bg-slate-700`}>
              <ChevronRight size={20} className={isDarkMode ? 'text-slate-300' : 'text-slate-600'} />
            </button>
          </div>

          <div className="grid grid-cols-7 gap-1 mb-4 text-center">
            {['S','M','T','W','T','F','S'].map((d, i) => (
              <span key={`${d}-${i}`} className="text-xs text-slate-400 font-bold">{d}</span>
            ))}
            {days.map((day, idx) => (
              day ? (
                <button
                  key={idx}
                  type="button"
                  onClick={() => handleDateClick(day)}
                  className={`h-8 w-8 rounded-full text-sm flex items-center justify-center transition-colors ${
                    selectedDate && selectedDate.getDate() === day && selectedDate.getMonth() === viewDate.getMonth()
                      ? 'bg-indigo-600 text-white shadow-md shadow-indigo-500/30'
                      : isDarkMode 
                        ? 'text-slate-300 hover:bg-slate-700' 
                        : 'text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  {day}
                </button>
              ) : <span key={idx} />
            ))}
          </div>

          {selectedDate && (
            <div className={`pt-4 border-t ${isDarkMode ? 'border-slate-700' : 'border-slate-100'}`}>
               <div className="flex items-center justify-center gap-2">
                 <div className="flex flex-col items-center">
                    <label className="text-[10px] text-slate-400 uppercase font-bold mb-1">Hour</label>
                    <input 
                      type="number" 
                      min="0" max="23"
                      value={selectedDate.getHours()}
                      onChange={(e) => handleTimeChange('hours', e.target.value)}
                      className={`w-14 p-1 text-center rounded-md text-sm font-bold outline-none border focus:border-indigo-500 ${isDarkMode ? 'bg-slate-900 border-slate-600 text-white' : 'bg-slate-50 border-slate-200 text-slate-700'}`}
                    />
                 </div>
                 <span className="text-slate-400 mt-4">:</span>
                 <div className="flex flex-col items-center">
                    <label className="text-[10px] text-slate-400 uppercase font-bold mb-1">Min</label>
                    <input 
                      type="number" 
                      min="0" max="59"
                      value={selectedDate.getMinutes()}
                      onChange={(e) => handleTimeChange('minutes', e.target.value)}
                      className={`w-14 p-1 text-center rounded-md text-sm font-bold outline-none border focus:border-indigo-500 ${isDarkMode ? 'bg-slate-900 border-slate-600 text-white' : 'bg-slate-50 border-slate-200 text-slate-700'}`}
                    />
                 </div>
               </div>
            </div>
          )}
          
          <div className="mt-4 flex justify-end">
            <button 
                type="button"
                onClick={() => { onChange(''); setIsOpen(false); }}
                className="text-xs text-rose-500 hover:text-rose-600"
            >
                Clear
            </button>
          </div>

        </div>
      )}
    </div>
  );
};

const ConfettiCanvas = ({ trigger }) => {
  const canvasRef = useRef(null);
  const particles = useRef([]);
  const animationId = useRef(null);

  const animate = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    particles.current.forEach((p, index) => {
      p.x += p.vx;
      p.y += p.vy;
      p.vy += 0.5; // Gravity
      p.life -= p.decay;
      p.size *= 0.96; 

      ctx.globalAlpha = p.life;
      ctx.fillStyle = p.color;
      ctx.beginPath();
      
      if (index % 2 === 0) {
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
      } else {
        ctx.rect(p.x, p.y, p.size, p.size);
      }
      ctx.fill();
    });

    particles.current = particles.current.filter(p => p.life > 0);

    if (particles.current.length > 0) {
      animationId.current = requestAnimationFrame(animate);
    } else {
      animationId.current = null;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
    }
  };

  const spawnConfetti = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    // const ctx = canvas.getContext('2d');
    const colors = ['#6366f1', '#8b5cf6', '#ec4899', '#10b981', '#f59e0b', '#3b82f6'];

    for (let i = 0; i < 100; i++) {
      particles.current.push({
        x: window.innerWidth / 2, 
        y: window.innerHeight / 2,
        vx: (Math.random() - 0.5) * 25, 
        vy: (Math.random() - 0.5) * 25 - 10, 
        size: Math.random() * 8 + 4,
        color: colors[Math.floor(Math.random() * colors.length)],
        life: 1.0, 
        decay: Math.random() * 0.02 + 0.01
      });
    }

    if (!animationId.current) {
      animate();
    }
  };

  useEffect(() => {
    if (trigger > 0) {
      spawnConfetti();
    }
  }, [trigger]);

  

  return (
    <canvas 
      ref={canvasRef} 
      className="fixed inset-0 pointer-events-none z-50"
    />
  );
};

/**
 * --- COMPONENTS ---
 */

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

const SettingsModal = ({ isOpen, onClose, email, setEmail, isDarkMode }) => {
  const [localEmail, setLocalEmail] = useState(email);

  if (!isOpen) return null;
  
  const handleSave = () => {
    setEmail(localEmail);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-black/20 backdrop-blur-sm animate-in fade-in duration-300">
      <div className={`rounded-2xl shadow-2xl max-w-sm w-full p-6 border scale-100 animate-in zoom-in-95 duration-300 ${isDarkMode ? 'bg-slate-800 border-slate-700' : 'bg-white border-white/50'}`}>
         <div className="flex items-center justify-between mb-4">
            <h3 className={`text-lg font-bold flex items-center gap-2 ${isDarkMode ? 'text-white' : 'text-slate-800'}`}>
              <Settings size={20} className="text-indigo-500" /> Settings
            </h3>
            <button onClick={onClose}><X size={20} className="text-slate-400 hover:text-indigo-500" /></button>
         </div>
         
         <div className="space-y-4">
            <div>
              <label className={`block text-xs font-bold uppercase mb-1.5 ${isDarkMode ? 'text-slate-400' : 'text-slate-500'}`}>Registered Email</label>
              <div className="relative">
                <Mail size={16} className={`absolute left-3 top-1/2 -translate-y-1/2 ${isDarkMode ? 'text-slate-500' : 'text-slate-400'}`} />
                <input 
                  type="email" 
                  value={localEmail}
                  onChange={(e) => setLocalEmail(e.target.value)}
                  placeholder="name@example.com"
                  className={`w-full pl-9 pr-3 py-2.5 rounded-xl border outline-none focus:ring-2 focus:ring-indigo-500/50 transition-all ${
                    isDarkMode 
                      ? 'bg-slate-900 border-slate-700 text-white placeholder:text-slate-600' 
                      : 'bg-slate-50 border-slate-200 text-slate-800 placeholder:text-slate-400'
                  }`}
                />
              </div>
              <p className="text-[10px] text-slate-500 mt-2 leading-relaxed">
                We will simulate sending a warning email to this address 1 hour before a task is due.
              </p>
            </div>

            <button
              onClick={handleSave}
              className="w-full py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl font-semibold transition-all shadow-lg shadow-indigo-500/20 active:scale-95"
            >
              Save Changes
            </button>
         </div>
      </div>
    </div>
  );
};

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

export default function App() {
  const [todos, setTodos] = useStickyState([], 'todowala-data');
  const [userEmail, setUserEmail] = useStickyState('', 'todowala-email');
  
  const [inputValue, setInputValue] = useState('');
  const [priority, setPriority] = useState('medium');
  const [dueDate, setDueDate] = useState('');
  const [filter, setFilter] = useState('active'); 
  const [dragItemIndex, setDragItemIndex] = useState(null);
  const [dragOverItemIndex, setDragOverItemIndex] = useState(null);
  const [isDarkMode, setIsDarkMode] = useStickyState(false, 'todowala-theme');
  const [searchTerm, setSearchTerm] = useState('');
  const [showSuggestions, setShowSuggestions] = useState(false);
  
  // Modals & Notifications
  const [confettiTrigger, setConfettiTrigger] = useState(0);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [toast, setToast] = useState({ visible: false, message: '' });
  const [duplicateModal, setDuplicateModal] = useState({ isOpen: false, existingId: null, newText: '', newPriority: 'medium', newDueDate: '' });

  const debouncedSearchTerm = useDebounce(searchTerm, 300);

  // --- Background Check for 1 Hour Warning ---
  useEffect(() => {
    // Run check every 30 seconds
    const interval = setInterval(() => {
        if (!userEmail) return; // Don't check if no email registered

        const now = new Date();
        const oneHour = 60 * 60 * 1000;
        
        let needsUpdate = false;
        
        // Check all active tasks
        const updatedTodos = todos.map(todo => {
             if (todo.status !== 'active' || !todo.dueDate || todo.emailAlertSent) return todo;
             
             const due = new Date(todo.dueDate);
             const diff = due - now;

             // If due in less than 1 hour (and positive)
             if (diff > 0 && diff <= oneHour) {
                 needsUpdate = true;
                 // Trigger Toast
                 setToast({ visible: true, message: `Warning sent to ${userEmail} for "${todo.text}"` });
                 // Auto hide toast after 5s
                 setTimeout(() => setToast({ visible: false, message: '' }), 5000);
                 
                 return { ...todo, emailAlertSent: true };
             }
             return todo;
        });

        if (needsUpdate) {
            setTodos(updatedTodos);
        }

    }, 30000); // Check every 30s

    return () => clearInterval(interval);
  }, [todos, userEmail]);


  const activeCount = todos.filter(t => t.status === 'active').length;
  const completedCount = todos.filter(t => t.status === 'completed').length;
  const totalActionable = activeCount + completedCount;

  const overdueCount = todos.filter(t => {
      if (t.status !== 'active') return false;
      if (!t.dueDate) return false;
      const due = new Date(t.dueDate);
      return due < new Date();
  }).length;

  const createTodo = (text, priority, date) => ({
    id: Date.now(),
    text: text,
    status: 'active',
    priority: priority,
    dueDate: date,
    emailAlertSent: false, // New flag for tracking emails
    createdAt: new Date().toISOString()
  });

  const handleAddTodo = (e) => {
    e.preventDefault();
    if (!inputValue.trim()) return;

    const trimmedInput = inputValue.trim();
    const existingTodo = todos.find(t => t.text.toLowerCase() === trimmedInput.toLowerCase());

    if (existingTodo) {
      setDuplicateModal({
        isOpen: true,
        existingId: existingTodo.id,
        newText: trimmedInput,
        newPriority: priority,
        newDueDate: dueDate
      });
      return;
    }

    const newTodo = createTodo(trimmedInput, priority, dueDate);
    setTodos([newTodo, ...todos]);
    setInputValue('');
    setDueDate('');
  };

  const handleOverwrite = () => {
    setTodos(todos.map(t => 
      t.id === duplicateModal.existingId 
        ? { 
            ...t, 
            priority: duplicateModal.newPriority, 
            dueDate: duplicateModal.newDueDate,
            status: 'active', 
            emailAlertSent: false, // Reset alert if rewritten
            createdAt: new Date().toISOString() 
          } 
        : t
    ));
    setDuplicateModal({ isOpen: false, existingId: null, newText: '', newPriority: 'medium', newDueDate: '' });
    setInputValue('');
    setDueDate('');
  };

  const handleCopy = () => {
    const newTodo = createTodo(duplicateModal.newText, duplicateModal.newPriority, duplicateModal.newDueDate);
    setTodos([newTodo, ...todos]);
    setDuplicateModal({ isOpen: false, existingId: null, newText: '', newPriority: 'medium', newDueDate: '' });
    setInputValue('');
    setDueDate('');
  };

  const toggleComplete = (id) => {
    const todo = todos.find(t => t.id === id);
    const isNowComplete = todo.status !== 'completed';
    
    setTodos(todos.map(t => 
      t.id === id 
        ? { ...t, status: isNowComplete ? 'completed' : 'active' } 
        : t
    ));

    if (isNowComplete) {
        setConfettiTrigger(prev => prev + 1); 
    }
  };

  const updateTodoText = (id, newText) => {
    setTodos(todos.map(t => t.id === id ? { ...t, text: newText } : t));
  };

  const archiveTodo = (id) => {
    setTodos(todos.map(todo => {
        if (todo.id !== id) return todo;
        return { ...todo, status: todo.status === 'archived' ? 'active' : 'archived' };
    }));
  };

  const deleteTodo = (id) => {
    setTodos(todos.filter(todo => todo.id !== id));
  };

  const clearCompleted = () => {
    if (window.confirm("Are you sure you want to delete all completed tasks?")) {
        setTodos(todos.filter(t => t.status !== 'completed'));
    }
  };

  const handleDragStart = (e, index) => setDragItemIndex(index);
  const handleDragEnter = (e, index) => setDragOverItemIndex(index);
  const handleDragEnd = () => {
    const _todos = [...todos];
    if (dragItemIndex !== null && dragOverItemIndex !== null && filter === 'active' && !debouncedSearchTerm) {
        const filteredList = _todos.filter(t => t.status === filter);
        const itemToMove = filteredList[dragItemIndex];
        
        const realFromIndex = _todos.indexOf(itemToMove);
        const realToIndex = _todos.indexOf(filteredList[dragOverItemIndex]);

        if (realFromIndex !== -1 && realToIndex !== -1) {
             const updatedTodos = [..._todos];
             updatedTodos.splice(realFromIndex, 1);
             updatedTodos.splice(realToIndex, 0, itemToMove);
             setTodos(updatedTodos);
        }
    }
    setDragItemIndex(null);
    setDragOverItemIndex(null);
  };

  const filteredTodos = todos
    .filter(todo => todo.status === filter)
    .filter(todo => todo.text.toLowerCase().includes(debouncedSearchTerm.toLowerCase()));

  const searchSuggestions = searchTerm.length > 0 
    ? todos.filter(t => t.text.toLowerCase().includes(searchTerm.toLowerCase())).slice(0, 5) 
    : [];

  return (
    <div className={`min-h-screen font-sans transition-colors duration-500 ease-in-out selection:bg-indigo-500 selection:text-white ${isDarkMode ? 'bg-slate-900 text-slate-100' : 'bg-[#F3F4F6] text-slate-800'}`}>
      
      {/* Modals & Overlays */}
      <ConfettiCanvas trigger={confettiTrigger} />
      <Toast visible={toast.visible} message={toast.message} onClose={() => setToast({ ...toast, visible: false })} />
      <SettingsModal 
        isOpen={settingsOpen} 
        onClose={() => setSettingsOpen(false)} 
        email={userEmail} 
        setEmail={setUserEmail} 
        isDarkMode={isDarkMode} 
      />
      <DuplicateModal 
        isOpen={duplicateModal.isOpen}
        onClose={() => setDuplicateModal({ ...duplicateModal, isOpen: false })}
        onOverwrite={handleOverwrite}
        onCopy={handleCopy}
        existingTodo={todos.find(t => t.id === duplicateModal.existingId)}
        newTodo={{ text: duplicateModal.newText }}
      />

      {/* Background decoration */}
      <div className="fixed top-0 left-0 w-full h-full overflow-hidden pointer-events-none z-0">
        <div className={`absolute -top-[10%] -left-[10%] w-[50%] h-[50%] rounded-full blur-3xl filter animate-blob transition-colors duration-1000 ${isDarkMode ? 'bg-indigo-900/20 mix-blend-screen' : 'bg-purple-200/30 mix-blend-multiply'}`}></div>
        <div className={`absolute top-[10%] -right-[10%] w-[40%] h-[40%] rounded-full blur-3xl filter animate-blob animation-delay-2000 transition-colors duration-1000 ${isDarkMode ? 'bg-violet-900/20 mix-blend-screen' : 'bg-indigo-200/30 mix-blend-multiply'}`}></div>
        <div className={`absolute -bottom-[10%] left-[20%] w-[40%] h-[40%] rounded-full blur-3xl filter animate-blob animation-delay-4000 transition-colors duration-1000 ${isDarkMode ? 'bg-blue-900/20 mix-blend-screen' : 'bg-pink-200/30 mix-blend-multiply'}`}></div>
      </div>

      <div className="relative z-10 max-w-2xl mx-auto px-4 py-8 md:py-16">
        <Header 
          activeCount={activeCount} 
          completedCount={completedCount}
          totalCount={totalActionable}
          overdueCount={overdueCount} 
          isDarkMode={isDarkMode} 
          toggleTheme={() => setIsDarkMode(!isDarkMode)} 
          onOpenSettings={() => setSettingsOpen(true)}
        />

        {/* Spotlight Input Area */}
        <SpotlightCard className={`mb-8 shadow-xl ${isDarkMode ? 'shadow-black/20' : 'shadow-indigo-100/50'}`}>
           <div className="p-2 backdrop-blur-sm relative z-20">
              <form onSubmit={handleAddTodo} className="flex flex-col gap-2 relative">
                
                <div className="flex flex-col md:flex-row gap-2">
                    <div className="relative flex-grow">
                      <input
                          type="text"
                          value={inputValue}
                          onChange={(e) => setInputValue(e.target.value)}
                          placeholder="Add a new task..."
                          className={`w-full pl-4 pr-4 py-4 bg-transparent outline-none font-medium transition-colors ${isDarkMode ? 'text-white placeholder:text-slate-500' : 'text-slate-700 placeholder:text-slate-400'}`}
                      />
                    </div>
                    
                    <div className="flex items-center gap-2 px-2 pb-2 md:pb-0">
                        {/* CUSTOM DATE PICKER */}
                        <ModernDatePicker 
                          value={dueDate} 
                          onChange={setDueDate} 
                          isDarkMode={isDarkMode} 
                        />

                        <select 
                            value={priority}
                            onChange={(e) => setPriority(e.target.value)}
                            className={`h-10 px-3 rounded-lg text-sm font-medium outline-none cursor-pointer border-none transition-colors ${
                                isDarkMode 
                                ? 'bg-slate-700 text-slate-300 focus:ring-2 focus:ring-indigo-500' 
                                : 'bg-slate-50 text-slate-600 focus:ring-2 focus:ring-indigo-100'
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

                {/* Search Bar Toggle Area */}
                {todos.length > 0 && (
                    <div className={`relative flex flex-col border-t px-2 ${isDarkMode ? 'border-slate-700' : 'border-slate-100'}`}>
                        <div className="flex items-center py-1">
                            <Search size={16} className={`mr-2 ${isDarkMode ? 'text-slate-500' : 'text-slate-400'}`} />
                            <input 
                                type="text"
                                placeholder="Search tasks..."
                                value={searchTerm}
                                onChange={(e) => {
                                    setSearchTerm(e.target.value);
                                    setShowSuggestions(true);
                                }}
                                onFocus={() => setShowSuggestions(true)}
                                className={`w-full py-2 bg-transparent outline-none text-sm ${isDarkMode ? 'text-slate-300 placeholder:text-slate-600' : 'text-slate-600 placeholder:text-slate-400'}`}
                            />
                            {searchTerm && (
                                <button onClick={() => setSearchTerm('')} type="button" className="text-slate-400 hover:text-indigo-500 hover:rotate-90 transition-transform">
                                    <X size={14} />
                                </button>
                            )}
                        </div>
                        
                        {showSuggestions && searchTerm && searchSuggestions.length > 0 && (
                            <div className={`absolute top-full left-0 right-0 mt-2 p-2 rounded-xl shadow-xl border z-50 animate-in slide-in-from-top-2 ${isDarkMode ? 'bg-slate-800 border-slate-700' : 'bg-white border-slate-100'}`}>
                                <p className={`text-[10px] uppercase font-bold px-3 py-1 mb-1 ${isDarkMode ? 'text-slate-500' : 'text-slate-400'}`}>Suggestions</p>
                                <ul>
                                    {searchSuggestions.map(suggestion => (
                                        <li 
                                            key={suggestion.id}
                                            onClick={() => {
                                                setSearchTerm(suggestion.text);
                                                setShowSuggestions(false);
                                            }}
                                            className={`px-3 py-2 rounded-lg text-sm cursor-pointer flex items-center justify-between group ${isDarkMode ? 'hover:bg-slate-700 text-slate-300' : 'hover:bg-slate-50 text-slate-700'}`}
                                        >
                                            <span>{suggestion.text}</span>
                                            <span className={`text-[10px] px-1.5 py-0.5 rounded opacity-0 group-hover:opacity-100 transition-opacity ${
                                                suggestion.status === 'completed' ? 'bg-emerald-100 text-emerald-600' : 'bg-indigo-100 text-indigo-600'
                                            }`}>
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

        {/* Filters & Actions */}
        <div className="flex flex-col sm:flex-row justify-between items-center mb-6 gap-4">
            <div className={`p-1 rounded-xl flex gap-1 shadow-sm border backdrop-blur-md ${isDarkMode ? 'bg-slate-800/40 border-slate-700' : 'bg-white/60 border-white/50'}`}>
                {['active', 'completed', 'archived'].map((f) => (
                    <button
                        key={f}
                        onClick={() => setFilter(f)}
                        className={`
                            px-4 py-2 rounded-lg text-sm font-semibold capitalize transition-all duration-200 active:scale-95
                            ${filter === f 
                                ? (isDarkMode ? 'bg-slate-700 text-indigo-400 shadow-sm' : 'bg-white text-indigo-600 shadow-sm') 
                                : (isDarkMode ? 'text-slate-400 hover:text-slate-200 hover:bg-slate-700/50' : 'text-slate-500 hover:text-slate-700 hover:bg-white/50')}
                        `}
                    >
                        {f}
                    </button>
                ))}
            </div>

            {filter === 'completed' && filteredTodos.length > 0 && (
                <button 
                    onClick={clearCompleted}
                    className="text-xs text-rose-500 hover:text-rose-600 font-medium flex items-center gap-1 px-3 py-1.5 rounded-lg hover:bg-rose-500/10 active:scale-95 transition-all"
                >
                    <Trash2 size={12} /> Clear Completed
                </button>
            )}
        </div>

        {/* Todo List */}
        <div className="space-y-1 min-h-[300px]">
          {filteredTodos.length === 0 ? (
            <EmptyState type={filter} isDarkMode={isDarkMode} isSearchActive={!!debouncedSearchTerm} />
          ) : (
            filteredTodos.map((todo, index) => (
              <TodoItem 
                key={todo.id} 
                index={index}
                todo={todo}
                toggleComplete={toggleComplete}
                deleteTodo={deleteTodo}
                archiveTodo={archiveTodo}
                updateTodoText={updateTodoText}
                onDragStart={handleDragStart}
                onDragEnter={handleDragEnter}
                onDragEnd={handleDragEnd}
                isDragging={index === dragItemIndex}
                isDarkMode={isDarkMode}
              />
            ))
          )}
        </div>

        {/* Footer info */}
        <div className={`mt-12 text-center text-xs ${isDarkMode ? 'text-slate-600' : 'text-slate-400'}`}>
            <p className="flex items-center justify-center gap-2">
                <Edit3 size={10} /> Double-click a task to edit
            </p>
            <p className="mt-2">© 2024 TodoWala. Crafted with React & Tailwind.</p>
        </div>
      </div>

      {/* CSS for custom animations */}
      <style>{`
        @keyframes blob {
          0% { transform: translate(0px, 0px) scale(1); }
          33% { transform: translate(30px, -50px) scale(1.1); }
          66% { transform: translate(-20px, 20px) scale(0.9); }
          100% { transform: translate(0px, 0px) scale(1); }
        }
        @keyframes pop {
          0% { transform: scale(1); }
          50% { transform: scale(1.4); }
          100% { transform: scale(1); }
        }
        @keyframes slideUp {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes shake {
          0%, 100% { transform: translateX(0); }
          25% { transform: translateX(-2px) rotate(-5deg); }
          75% { transform: translateX(2px) rotate(5deg); }
        }
        @keyframes shimmer {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(100%); }
        }
        @keyframes bounce-slow {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-10px); }
        }
        @keyframes spin-slow {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        @keyframes shine {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(100%); }
        }

        .animate-blob { animation: blob 7s infinite; }
        .animation-delay-2000 { animation-delay: 2s; }
        .animation-delay-4000 { animation-delay: 4s; }
        .animate-pop { animation: pop 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275); }
        .animate-slide-up { animation: slideUp 0.4s ease-out forwards; }
        .hover\\:animate-shake:hover { animation: shake 0.4s ease-in-out; }
        .animate-shimmer { animation: shimmer 2s infinite linear; }
        .animate-bounce-slow { animation: bounce-slow 3s infinite ease-in-out; }
        .animate-spin-slow { animation: spin-slow 8s linear infinite; }
        .group-hover\\:animate-shine:hover { animation: shine 1.5s infinite; }
        
        .ease-spring { transition-timing-function: cubic-bezier(0.4, 0.0, 0.2, 1); }
      `}</style>
    </div>
  );
}