import React from "react";

const Sidebar = ({ tasks }) => {
  const pending = tasks.filter((task) => task.completed === false).length;
  const completed = tasks.filter((task) => task.completed === true).length;

  const categoryCount = {
    Work: tasks.filter((task) => task.category === "Work").length,
    Personal: tasks.filter((task) => task.category === "Personal").length,
    Study: tasks.filter((task) => task.category === "Study").length,
    Others: tasks.filter((task) => task.category === "Others").length,
  };

  return (
    <aside className="flex flex-col justify-between gap-5 w-full max-w-75 min-h-screen h-full bg-[#F8F7FF] border-r border-[#EAE6FA] px-4.5 py-6 overflow-y-auto">
      {/* Top Section */}
      <div className="flex flex-col">
        {/* 1. Brand Section */}
        <div className="flex items-center gap-3 px-1 mb-7">
          <div className="w-10.5 h-10.5 shrink-0 rounded-xl bg-linear-to-br from-[#7758F5] to-[#6847E8] shadow-[0_6px_14px_rgba(104,71,232,0.24)] flex items-center justify-center text-white">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.75"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="w-5.5 h-5.5"
            >
              <polyline points="20 6 9 17 4 12" />
            </svg>
          </div>

          <div className="flex flex-col min-w-0">
            <span className="text-xl font-bold text-[#1E1B39] tracking-tight">
              Agenda
            </span>

            <span className="text-[11.5px] font-medium text-[#7C7895] mt-0.75">
              Plan. Organize. Get it done.
            </span>
          </div>
        </div>

        {/* 2. Navigation Section */}
        <nav className="flex flex-col gap-1.5">
          {/* All Tasks */}
          <button className="w-full flex items-center justify-between px-3 py-2.5 rounded-xl bg-linear-to-r from-[#EBE6FF] to-[#F2EFFF] text-[#6847E8] font-semibold shadow-[0_2px_8px_rgba(104,71,232,0.08)] hover:bg-[#F0ECFE] transition-all">
            <span className="flex items-center gap-2.75">
              <svg
                viewBox="0 0 24 24"
                fill="currentColor"
                className="w-4.5 h-4.5"
              >
                <rect x="3" y="3" width="7.5" height="7.5" rx="2" />
                <rect x="13.5" y="3" width="7.5" height="7.5" rx="2" />
                <rect x="3" y="13.5" width="7.5" height="7.5" rx="2" />
                <rect x="13.5" y="13.5" width="7.5" height="7.5" rx="2" />
              </svg>

              <span className="text-sm">All Tasks</span>
            </span>

            <span className="min-w-6 h-6 px-1.75 rounded-full bg-[#DDD5FF] text-[#6847E8] text-xs font-semibold flex items-center justify-center">
              {tasks.length}
            </span>
          </button>

          {/* Pending */}
          <button className="w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-[#1E1B39] font-medium hover:bg-[#F0ECFE] transition-all">
            <span className="flex items-center gap-2.75">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="w-4.5 h-4.5"
              >
                <circle cx="12" cy="12" r="9" />
                <polyline points="12 7 12 12 15.5 14" />
              </svg>

              <span className="text-sm">Pending</span>
            </span>

            <span className="min-w-6 h-6 px-1.75 rounded-full bg-[#EFEDF9] text-[#3B3759] text-xs font-semibold flex items-center justify-center">
              {pending}
            </span>
          </button>

          {/* Completed */}
          <button className="w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-[#1E1B39] font-medium hover:bg-[#F0ECFE] transition-all">
            <span className="flex items-center gap-2.75">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="w-4.5 h-4.5"
              >
                <circle cx="12" cy="12" r="9" />
                <polyline points="9 12.2 11.2 14.4 15.5 9.8" />
              </svg>

              <span className="text-sm">Completed</span>
            </span>

            <span className="min-w-6 h-6 px-1.75 rounded-full bg-[#EFEDF9] text-[#3B3759] text-xs font-semibold flex items-center justify-center">
              {completed}
            </span>
          </button>
        </nav>

        {/* Divider */}
        <div className="h-px w-full bg-[#ECE9F7] my-5" />

        {/* 3. Tags Section */}
        <section className="flex flex-col">
          {/* Tags Header */}
          <div className="flex items-center justify-between px-1 mb-3.5">
            <div className="flex items-center gap-2 text-[#1E1B39] text-sm font-semibold">
              <svg
                viewBox="0 0 24 24"
                fill="currentColor"
                className="w-4 h-4 text-[#464264]"
              >
                <path d="M12.586 2.586A2 2 0 0 0 11.172 2H4a2 2 0 0 0-2 2v7.172a2 2 0 0 0 .586 1.414l8.704 8.704a2.426 2.426 0 0 0 3.42 0l6.58-6.58a2.426 2.426 0 0 0 0-3.42l-8.704-8.704ZM7 9a2 2 0 1 1 0-4 2 2 0 0 1 0 4Z" />
              </svg>

              <span>Tags</span>
            </div>
          </div>

          {/* Tags List */}
          <div className="flex flex-col gap-2">
            {/* Work */}
            <button className="w-full flex items-center justify-between px-1 py-0.5 rounded-lg">
              <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#EFECFC] text-[#1E1B39] text-[13px] font-medium hover:bg-[#E6E1FB] transition-all">
                <span className="w-2.25 h-2.25 rounded-full bg-[#2563EB]" />
                Work
              </span>

              <span className="min-w-6 h-6 px-1.75 rounded-full bg-[#EFEDF9] text-[#3B3759] text-xs font-semibold flex items-center justify-center">
                {categoryCount.Work}
              </span>
            </button>

            {/* Personal */}
            <button className="w-full flex items-center justify-between px-1 py-0.5 rounded-lg">
              <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#EFECFC] text-[#1E1B39] text-[13px] font-medium hover:bg-[#E6E1FB] transition-all">
                <span className="w-2.25 h-2.25 rounded-full bg-[#EC4899]" />
                Personal
              </span>

              <span className="min-w-6 h-6 px-1.75 rounded-full bg-[#EFEDF9] text-[#3B3759] text-xs font-semibold flex items-center justify-center">
                {categoryCount.Personal}
              </span>
            </button>

            {/* Study */}
            <button className="w-full flex items-center justify-between px-1 py-0.5 rounded-lg">
              <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#EFECFC] text-[#1E1B39] text-[13px] font-medium hover:bg-[#E6E1FB] transition-all">
                <span className="w-2.25 h-2.25 rounded-full bg-[#16A34A]" />
                Study
              </span>

              <span className="min-w-6 h-6 px-1.75 rounded-full bg-[#EFEDF9] text-[#3B3759] text-xs font-semibold flex items-center justify-center">
                {categoryCount.Study}
              </span>
            </button>

            {/* Others */}
            <button className="w-full flex items-center justify-between px-1 py-0.5 rounded-lg">
              <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#EFECFC] text-[#1E1B39] text-[13px] font-medium hover:bg-[#E6E1FB] transition-all">
                <span className="w-2.25 h-2.25 rounded-full bg-[#6B7280]" />
                Others
              </span>

              <span className="min-w-6 h-6 px-1.75 rounded-full bg-[#EFEDF9] text-[#3B3759] text-xs font-semibold flex items-center justify-center">
                {categoryCount.Others}
              </span>
            </button>
          </div>
        </section>
      </div>

      {/* 4. Bottom Motivational Card */}
      <div className="mt-auto rounded-2xl bg-linear-to-b from-[#EFEAFF] to-[#E6DFFF] border border-[rgba(104,71,232,0.08)] shadow-[0_4px_14px_rgba(104,71,232,0.06)] px-4 py-5 flex flex-col items-center text-center">
        <div className="w-10 h-10 flex items-center justify-center mb-2.5 transition-transform duration-300 hover:-translate-y-0.75 hover:rotate-3">
          <span className="text-3xl">🚀</span>
        </div>

        <p className="text-[14.5px] font-bold text-[#1E1B39] leading-tight">
          You're doing great!
        </p>

        <p className="text-[12.5px] font-medium text-[#6847E8] mt-1">
          Keep going ✨
        </p>
      </div>
    </aside>
  );
};

export default Sidebar;
