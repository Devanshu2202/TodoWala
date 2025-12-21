import { Mail, Settings, X } from "lucide-react";
import { useState } from "react";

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

export default SettingsModal;