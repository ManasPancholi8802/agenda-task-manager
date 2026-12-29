import React, { useContext } from "react";
import { MyAgenda } from "../context/MyContext";

const TCard = ({ ind, task, deleteTask, toggleTaskStatus }) => {
  let { setFormDisplay, setIsEditing, setSelectedTask } = useContext(MyAgenda);

  const categoryColors = {
    Work: "bg-[#2563eb] text-white",
    Personal: "bg-[#ec4899] text-white",
    Study: "bg-[#16a34a] text-white",
    Others: "bg-[#6b7280] text-white",
  };

  return (
    <div className="w-full  mx-auto px-8 py-3 flex flex-col gap-2 bg-[#F9F8FE] dark:bg-[#10111A]">
      {/* Task Card */}
      <article
        className={`w-full ${
          task.completed
            ? "bg-gray-100 dark:bg-[#1A1C2A]"
            : "bg-white dark:bg-[#1E2030]"
        } border border-[#E8E4F8] dark:border-[#2A2B42] rounded-xl shadow-[0_2px_8px_rgba(20,22,61,0.03)] px-5.5 py-4 flex items-center justify-between gap-4 transition-all duration-200 hover:border-[#CFC6F2] hover:shadow-[0_6px_18px_rgba(108,85,224,0.11)]`}
      >
        {/* Left Section */}
        <div className="flex items-start gap-3.5 min-w-0 flex-1">
          {/* Checkbox */}
          <button
            onClick={() => toggleTaskStatus(ind)}
            type="button"
            aria-label="Toggle task completion"
            className={`w-5 h-5 mt-0.5 rounded-md border-[1.8px] flex items-center justify-center shrink-0 cursor-pointer transition-all duration-200 ${
              task.completed
                ? "bg-green-500 border-green-500"
                : "bg-white border-[#C9C3E6] hover:border-[#6C55E0] dark:bg-[#25273A] dark:border-[#3A3C58]"
            }`}
          >
            {task.completed && (
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="none"
                stroke="white"
                strokeWidth="3"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="w-3 h-3"
              >
                <polyline points="20 6 9 17 4 12" />
              </svg>
            )}
          </button>

          {/* Task Details */}
          <div className="flex flex-col items-start gap-1.5 min-w-0">
            <span
              className={`text-[15px] font-medium text-[#14163D] leading-[1.35] ${
                task.completed
                  ? "line-through text-gray-400 dark:text-gray-500"
                  : "text-[#14163D] dark:text-white"
              }`}
            >
              {task.taskTitle}
            </span>

            {/* Category Tag */}
            <span
              className={`inline-flex items-center px-2.5 py-0.75 rounded-full text-xs font-medium leading-[1.3] ${
                categoryColors[task.category] || "bg-[#6b7280]"
              }`}
            >
              {task.category}
            </span>
          </div>
        </div>

        {/* Right Section */}
        <div className="flex items-center gap-5 shrink-0">
          {/* Due Date */}
          <span className="inline-flex items-center gap-1.5 text-[13.5px] font-normal text-[#6B6E85] dark:text-[#9CA0B8] whitespace-nowrap">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.9"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="w-3.75 h-3.75 text-[#8A8DA3] shrink-0"
              aria-hidden="true"
            >
              <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
              <line x1="16" y1="2" x2="16" y2="6" />
              <line x1="8" y1="2" x2="8" y2="6" />
              <line x1="3" y1="10" x2="21" y2="10" />
            </svg>

            <span>{task.dueDate}</span>
          </span>

          {/* Action Buttons */}
          <div className="inline-flex items-center gap-3">
            {/* Edit Button */}
            <button
              onClick={() => {
                setSelectedTask(task);
                setFormDisplay((prev) => !prev);
                setIsEditing(true);
              }}
              type="button"
              aria-label="Edit Finish React project"
              title="Edit task"
              className="w-8 h-8 rounded-lg border-none bg-transparent flex items-center justify-center cursor-pointer text-[#6B6E85] dark:text-[#9CA0B8] transition-all duration-150 hover:bg-[#F2EFFD] dark:hover:bg-[#2A2250] hover:text-[#6C55E0] active:scale-90"
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.9"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="w-4 h-4"
                aria-hidden="true"
              >
                <path d="M17 3a2.828 2.828 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5L17 3z" />
              </svg>
            </button>

            {/* Delete Button */}
            <button
              onClick={() => deleteTask(ind)}
              type="button"
              aria-label="Delete Finish React project"
              title="Delete task"
              className="w-8 h-8 rounded-lg border-none bg-transparent flex items-center justify-center cursor-pointer text-[#EF4444] transition-all duration-150 hover:bg-[#FEF2F2] dark:hover:bg-[#3A1F2B] hover:text-[#DC2626] active:scale-90"
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.9"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="w-4 h-4"
                aria-hidden="true"
              >
                <polyline points="3 6 5 6 21 6" />
                <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
                <line x1="10" y1="11" x2="10" y2="17" />
                <line x1="14" y1="11" x2="14" y2="17" />
              </svg>
            </button>
          </div>
        </div>
      </article>
    </div>
  );
};

export default TCard;
