import React, { useContext } from "react";
import { MyAgenda } from "../context/MyContext";

const TaskList = () => {
  let { tasks, search, setSearch, filter, setFilter } = useContext(MyAgenda);

  const pending = tasks.filter((task) => task.completed === false).length;
  const completed = tasks.filter((task) => task.completed === true).length;

  return (
    <div className="flex w-full flex-col gap-6 bg-[#F9F8FE] px-8 py-6 font-['IBM_Plex_Sans',sans-serif] text-[#14163D] dark:bg-[#10111A] dark:text-[#F1F1F8] antialiased">
      {/* Stats */}
      <section
        aria-label="Task statistics"
        className="grid grid-cols-1 gap-3 md:grid-cols-3 md:gap-4.5"
      >
        {[
          {
            value: tasks.length,
            label: "Total Tasks",
            color:
              "bg-[#ECE8FD] text-[#6C55E0] dark:bg-[#2A2250] dark:text-[#A78BFA]", // Total
            icon: (
              <>
                <rect x="8" y="2" width="8" height="4" rx="1" />
                <path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2M9 12h6M9 16h6" />
              </>
            ),
          },
          {
            value: pending,
            label: "Pending",
            color:
              "bg-[#E8EFFE] text-[#3B82F6] dark:bg-[#1B2A4A] dark:text-[#60A5FA]", // Pending
            icon: (
              <>
                <circle cx="12" cy="12" r="9" />
                <path d="M12 7v5l3.5 2" />
              </>
            ),
          },
          {
            value: completed,
            label: "Completed",
            color:
              "bg-[#EAF8F1] text-[#16A34A] dark:bg-[#132F2A] dark:text-[#34D399]", // Completed
            icon: (
              <>
                <circle cx="12" cy="12" r="9" />
                <path d="m9 12.2 2.2 2.2 4.3-4.6" />
              </>
            ),
          },
        ].map((stat) => (
          <div
            key={stat.label}
            className="flex items-center gap-4 rounded-xl border border-[#E8E4F8] bg-white dark:bg-[#1E2030] dark:border-[#2A2B42] px-5.5 py-5 shadow-[0_2px_10px_rgba(20,22,61,0.03)] transition hover:border-[#D6CEF4] hover:shadow-[0_4px_16px_rgba(108,85,224,0.08)]"
          >
            <div
              aria-hidden="true"
              className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-full ${stat.color}`}
            >
              <svg
                className="h-5.5 w-5.5"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                {stat.icon}
              </svg>
            </div>
            <div className="flex flex-col">
              <span className="text-[28px] font-bold leading-[1.15] tracking-tight">
                {stat.value}
              </span>
              <span className="mt-0.5 text-[13.5px] font-medium text-[#6B6E85]">
                {stat.label}
              </span>
            </div>
          </div>
        ))}
      </section>

      {/* Search and filter */}
      <section
        aria-label="Search and filter tasks"
        className="flex items-center gap-3.5"
      >
        <div className="relative flex flex-1 items-center">
          <svg
            aria-hidden="true"
            className="pointer-events-none absolute left-4 h-4.5 w-4.5 text-[#6B6E85]"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
          >
            <circle cx="11" cy="11" r="8" />
            <path d="m21 21-4.35-4.35" />
          </svg>
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            type="search"
            aria-label="Search tasks"
            placeholder="Search tasks..."
            className="h-11 w-full rounded-xl border border-[#E8E4F8] bg-white dark:bg-[#1E2030] dark:border-[#2A2B42] pl-11 pr-4 text-[14.5px] shadow-[0_2px_10px_rgba(20,22,61,0.03)] outline-none placeholder:text-[#6B6E85] focus:border-[#6C55E0] focus:ring-[3px] focus:ring-[#6C55E0]/10"
          />
        </div>
        <div className="relative shrink-0">
          <select
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            aria-label="Filter tasks by status"
            className="h-11 min-w-34 cursor-pointer appearance-none rounded-xl border border-[#E8E4F8] bg-white dark:bg-[#1E2030] dark:border-[#2A2B42] pl-4 pr-10 text-[14.5px] font-medium shadow-[0_2px_10px_rgba(20,22,61,0.03)] outline-none hover:border-[#D6CEF4] focus:border-[#6C55E0] focus:ring-[3px] focus:ring-[#6C55E0]/10"
          >
            <option value="all">All</option>
            <option value="pending">Pending</option>
            <option value="completed">Completed</option>
          </select>
          <svg
            aria-hidden="true"
            className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#6B6E85]"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="m6 9 6 6 6-6" />
          </svg>
        </div>
      </section>

      {/* Render your task cards here */}
    </div>
  );
};

export default TaskList;
