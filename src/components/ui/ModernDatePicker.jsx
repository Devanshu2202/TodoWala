import { useRef, useState } from "react";
import { useClickOutside } from "../../hooks";
import { CalendarDays, ChevronLeft, ChevronRight } from "lucide-react";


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

export default ModernDatePicker;
