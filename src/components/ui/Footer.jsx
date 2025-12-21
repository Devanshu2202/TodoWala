import { Edit3 } from "lucide-react";

const Footer = ({ isDarkMode }) => {
  return (
    <div
      className={`mt-12 text-center text-xs ${
        isDarkMode ? "text-slate-600" : "text-slate-400"
      }`}
    >
      <p className="flex items-center justify-center gap-2">
        <Edit3 size={10} /> Double-click a task to edit
      </p>
      <p className="mt-2">© 2024 TodoWala. Crafted with React & Tailwind.</p>
    </div>
  );
};

export default Footer;
