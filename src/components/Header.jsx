import React, { useContext } from "react";
import { MyAgenda } from "../context/MyContext";

const Header = ({ toggleTheme }) => {
  let { setFormDisplay, setIsEditing } = useContext(MyAgenda);

  return (
    <header className="w-full bg-white dark:bg-[#161725] border-b border-[#EFECFA] dark:border-[#2A2B42] px-8 py-6 flex items-center justify-between gap-6">
      {/* Left Section */}
      <div className="flex flex-col justify-center min-w-0">
        <h1 className="text-[36px] font-bold text-[#141737] dark:text-white tracking-tight leading-[1.15]">
          Things on your Agenda
        </h1>

        <p className="text-lg font-normal text-[#4C506B] dark:text-[#9CA0B8] mt-1.5 leading-relaxed">
          Stay productive, one task at a time.
        </p>
      </div>

      {/* Right Section */}
      <div className="flex flex-col items-end justify-center gap-3.5 shrink-0">
        {/* Utility Row */}
        <div className="flex items-center gap-3.5">
          {/* Theme Toggle */}
          <button
            onClick={toggleTheme}
            type="button"
            className="w-9 h-9 rounded-[10px] flex items-center justify-center text-[#141737] dark:text-[#C7C9DA] hover:bg-[#F3F0FF] dark:hover:bg-[#25273A] hover:text-[#7054E8] transition-all active:scale-95"
          >
            <svg
              className="w-5.25 h-5.25"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.9"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <circle cx="12" cy="12" r="4" />
              <path d="M12 2v2" />
              <path d="M12 20v2" />
              <path d="m4.93 4.93 1.41 1.41" />
              <path d="m17.66 17.66 1.41 1.41" />
              <path d="M2 12h2" />
              <path d="M20 12h2" />
              <path d="m6.34 17.66-1.41 1.41" />
              <path d="m19.07 4.93-1.41 1.41" />
            </svg>
          </button>

          {/* User Avatar */}
          {/* <button
            type="button"
            className="w-9 h-9 rounded-full bg-[#8874EC] text-white text-[15px] font-semibold flex items-center justify-center shadow-[0_2px_8px_rgba(112,84,232,0.22)] hover:bg-[#7054E8] hover:-translate-y-px transition-all"
          >
            M
          </button> */}
        </div>

        {/* Add Task Button */}
        <button
          onClick={() => {
            setIsEditing(false);
            setFormDisplay((prev) => !prev);
          }}
          type="button"
          className="flex items-center justify-center gap-2 px-5 py-2.75 rounded-xl bg-[#7054E8] text-white text-[15px] font-semibold shadow-[0_4px_14px_rgba(112,84,232,0.28)] hover:bg-[#6044D6] hover:-translate-y-px hover:shadow-[0_6px_18px_rgba(112,84,232,0.36)] active:scale-[0.98] transition-all"
        >
          <svg
            className="w-4.5 h-4.5 shrink-0"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <line x1="12" y1="5" x2="12" y2="19" />
            <line x1="5" y1="12" x2="19" y2="12" />
          </svg>

          <span>Add Task</span>
        </button>
      </div>
    </header>
  );
};

export default Header;
