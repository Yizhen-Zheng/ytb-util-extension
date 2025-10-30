import { useState, useEffect } from "react";
import { BookOpen, Search } from "lucide-react";

export default function LearnSearchBtn() {
  const [isHovered, setIsHovered] = useState(false);
  useEffect(() => {
    // Query the masthead element
    const masthead = document.querySelector("#masthead, ytd-masthead, .ytd-masthead");

    if (masthead) {
      const computedStyle = window.getComputedStyle(masthead);
      const bgColor = computedStyle.backgroundColor;
      console.log("Masthead background color:", bgColor);
    } else {
      console.log("Masthead element not found");
    }
  }, []);
  return (
    <button
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="relative flex items-center justify-center w-10 h-10 rounded-full transition-all duration-200 bg-transparent hover:bg-white/10 active:bg-white/20"
      style={{
        marginLeft: "8px",
        marginRight: "0px",
      }}
      aria-label="Search learning content"
    >
      {/* Main icon */}
      <div className="relative flex items-center justify-center">
        <BookOpen
          size={22}
          strokeWidth={1.5}
          className="text-white transition-opacity duration-200"
          style={{
            opacity: isHovered ? 0.9 : 1,
          }}
        />

        {/* Small search badge overlay */}
        <div
          className="absolute -bottom-0.5 -right-0.5 bg-blue-500 rounded-full p-0.5"
          style={{
            width: "12px",
            height: "12px",
          }}
        >
          <Search size={8} strokeWidth={3} className="text-white" />
        </div>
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
