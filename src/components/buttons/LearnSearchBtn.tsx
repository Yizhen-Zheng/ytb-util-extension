import { useState, useEffect } from "react";
import { BookOpen } from "lucide-react";

export default function LearnSearchBtn() {
  const [isHovered, setIsHovered] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(false);

  useEffect(() => {
    const mql = window.matchMedia("(prefers-color-scheme: dark)");
    // set initial
    setIsDarkMode(mql.matches);

    const onChange = (e: MediaQueryListEvent) => setIsDarkMode(e.matches);

    if (mql.addEventListener) {
      mql.addEventListener("change", onChange);
      return () => mql.removeEventListener("change", onChange);
    } else if ((mql as any).addListener) {
      (mql as any).addListener(onChange);
      return () => (mql as any).removeListener(onChange);
    }
  }, []);
  return (
    <button
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="h-[40px] w-[40px] relative flex items-center justify-center  rounded-full transition-all duration-200 bg-transparent hover:bg-white/10 active:bg-white/20 cursor-pointer"
      style={{
        marginLeft: "8px",
        marginRight: "0px",
      }}
      aria-label="Search learning content"
    >
      {/* Main icon */}
      <div className="relative flex items-center justify-center w-full h-full rounded-full overflow-hidden bg-gray-100">
        <BookOpen
          size={24}
          strokeWidth={1.5}
          className="text-white transition-opacity duration-200"
          style={{
            opacity: isHovered ? 0.9 : 1,
            color: isDarkMode ? "white" : "black",
          }}
        />
      </div>

      {/* Tooltip */}
      {isHovered && (
        <div
          className="absolute top-full mt-2 px-3 py-2 bg-gray-700 text-white text-xs rounded whitespace-nowrap pointer-events-none z-50"
          style={{
            boxShadow: "0 2px 8px rgba(0,0,0,0.3)",
          }}
        >
          Search learning content
          <div className="absolute -top-1 left-1/2 transform -translate-x-1/2 w-2 h-2 bg-gray-700 rotate-45" />
        </div>
      )}
    </button>
  );
}
