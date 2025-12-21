 const Background = ({ isDarkMode }) => {
  return (
    <div className="fixed top-0 left-0 w-full h-full overflow-hidden pointer-events-none z-0">
      <div
        className={`absolute -top-[10%] -left-[10%] w-[50%] h-[50%] rounded-full blur-3xl filter animate-blob transition-colors duration-1000 ${
          isDarkMode
            ? "bg-indigo-900/20 mix-blend-screen"
            : "bg-purple-200/30 mix-blend-multiply"
        }`}
      ></div>
      <div
        className={`absolute top-[10%] -right-[10%] w-[40%] h-[40%] rounded-full blur-3xl filter animate-blob animation-delay-2000 transition-colors duration-1000 ${
          isDarkMode
            ? "bg-violet-900/20 mix-blend-screen"
            : "bg-indigo-200/30 mix-blend-multiply"
        }`}
      ></div>
      <div
        className={`absolute -bottom-[10%] left-[20%] w-[40%] h-[40%] rounded-full blur-3xl filter animate-blob animation-delay-4000 transition-colors duration-1000 ${
          isDarkMode
            ? "bg-blue-900/20 mix-blend-screen"
            : "bg-pink-200/30 mix-blend-multiply"
        }`}
      ></div>
    </div>
  );
};
export default Background