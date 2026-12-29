import React, { useContext } from "react";
import { useForm } from "react-hook-form";
import { MyAgenda } from "../context/MyContext";

const Form = () => {
  let { setFormDisplay, tasks, setTasks, isEditing, selectedTask } =
    useContext(MyAgenda);

  let {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    mode: "onChange",
    defaultValues: isEditing
      ? selectedTask
      : {
          taskTitle: "",
          description: "",
          dueDate: "",
          category: "",
        },
  });

  const formSubmit = (data) => {
    if (isEditing) {
      // Update the selected task details
      const updatedTask = tasks.map((thisTask) =>
        thisTask === selectedTask
          ? { ...data, completed: selectedTask.completed ?? false }
          : thisTask,
      );
      setTasks(updatedTask);
      localStorage.setItem("tasks", JSON.stringify(updatedTask));
    } else {
      // Add new Task
      let arr = [...tasks, { ...data, completed: false }];
      setTasks(arr);
      localStorage.setItem("tasks", JSON.stringify(arr));
    }
    reset();
    setFormDisplay((prev) => !prev);
  };

  return (
    <div className="w-full absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 p-7 px-6 flex items-center justify-center bg-transparent z-10">
      {/* Modal Card */}
      <section
        className="w-full max-w-120 bg-white border border-[#ECE8FA] dark:bg-[#1E2030] dark:border-[#2A2B42] rounded-2xl shadow-[0_20px_44px_rgba(20,23,55,0.14),0_4px_14px_rgba(112,84,232,0.08)] p-7 flex flex-col gap-5"
        role="dialog"
        aria-modal="true"
        aria-labelledby="modalTitle"
      >
        {/* 1. Modal Header */}
        <header className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            {/* Plus Icon */}
            {isEditing ? null : (
              <span className="w-6 h-6 text-[#7054E8] flex items-center justify-center shrink-0">
                <svg
                  className="w-5.5 h-5.5"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <line x1="12" y1="5" x2="12" y2="19" />
                  <line x1="5" y1="12" x2="19" y2="12" />
                </svg>
              </span>
            )}

            <h2
              className="text-2xl font-bold text-[#141737] dark:text-white tracking-tight leading-tight"
              id="modalTitle"
            >
              {isEditing ? "Update Task" : "Add New Task"}
            </h2>
          </div>

          {/* Close Button */}
          <button
            onClick={() => setFormDisplay((prev) => !prev)}
            type="button"
            className="w-8 h-8 rounded-lg text-[#4C506B] dark:text-[#9CA0B8] dark:hover:bg-[#2A2B42] flex items-center justify-center hover:bg-[#F3F0FD] hover:text-[#141737] transition-colors"
            aria-label="Close modal"
          >
            <svg
              className="w-4.5 h-4.5"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
        </header>

        {/* 2. Task Form */}
        <form
          onSubmit={handleSubmit(formSubmit)}
          className="flex flex-col gap-4.5"
        >
          {/* Task Title */}
          <div className="flex flex-col gap-1.75">
            <label
              htmlFor="taskTitle"
              className="text-[13.5px] font-semibold text-[#141737] dark:text-white flex items-center gap-0.75"
            >
              Task Title
              <span className="text-[#EF4444]">*</span>
            </label>

            <input
              {...register("taskTitle", {
                required: "Title is Required!",
                pattern: {
                  value: /^\S.*$/,
                  message: "Spaces Not allowed at Beginning!",
                },
              })}
              type="text"
              id="taskTitle"
              placeholder="e.g. Plan weekend trip"
              className="w-full h-11 px-3.5 rounded-[10px] border-[1.5px] border-[#F3B4B4] bg-white dark:bg-[#161725] dark:border-[#34364F] dark:text-white text-sm text-[#141737] placeholder:text-[#8B8EA8] outline-none focus:border-[#7054E8] focus:ring-[3px] focus:ring-[#7054E8]/15 transition-all"
            />
          </div>

          {/* Task Description */}
          <div className="flex flex-col gap-1.75">
            <label
              htmlFor="taskDescription"
              className="text-[13.5px] font-semibold text-[#141737] dark:text-white"
            >
              Description
              <span className="text-xs font-normal text-[#4C506B] ml-1">
                (Optional)
              </span>
            </label>

            <textarea
              {...register("description")}
              id="taskDescription"
              placeholder="Write a short description..."
              className="w-full min-h-21.5 p-[11px_14px] resize-y rounded-[10px] border-[1.5px] border-[#E2DDF5] bg-white dark:bg-[#161725] dark:border-[#34364F] dark:text-white text-sm text-[#141737] placeholder:text-[#8B8EA8] leading-relaxed outline-none focus:border-[#7054E8] focus:ring-[3px] focus:ring-[#7054E8]/15 transition-all"
            />
          </div>

          {/* 3. Due Date & Category */}
          <div className="grid grid-cols-2 gap-3.5">
            {/* Due Date */}
            <div className="flex flex-col gap-1.75">
              <label
                htmlFor="dueDate"
                className="text-[13.5px] font-semibold text-[#141737] dark:text-white"
              >
                Due Date
                <span className="text-[#EF4444] ml-0.75">*</span>
              </label>

              <div className="relative flex items-center">
                {/* Calendar Icon */}
                <svg
                  className="absolute left-3.25 w-4 h-4 text-[#4C506B] pointer-events-none"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.9"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <rect x="3" y="4" width="18" height="18" rx="2" />
                  <line x1="16" y1="2" x2="16" y2="6" />
                  <line x1="8" y1="2" x2="8" y2="6" />
                  <line x1="3" y1="10" x2="21" y2="10" />
                </svg>

                <input
                  {...register("dueDate", { required: "Date is required!" })}
                  type="date"
                  id="dueDate"
                  className="w-full h-11 pl-9.5 pr-3 rounded-[10px] border-[1.5px] border-[#E2DDF5] bg-white dark:bg-[#161725] dark:border-[#34364F] dark:text-white text-sm text-[#141737] outline-none focus:border-[#7054E8] focus:ring-[3px] focus:ring-[#7054E8]/15 transition-all cursor-pointer"
                />
              </div>
            </div>

            {/* Category */}
            <div className="flex flex-col gap-1.75">
              <label
                htmlFor="taskCategory"
                className="text-[13.5px] font-semibold text-[#141737] dark:text-white"
              >
                Category
              </label>

              <div className="relative flex items-center">
                {/* Category Indicator */}
                <span className="absolute left-3.25 w-2.5 h-2.5 rounded-full bg-[#2563EB] pointer-events-none" />

                <select
                  {...register("category")}
                  id="taskCategory"
                  defaultValue="Work"
                  className="appearance-none w-full h-11 pl-8 pr-8.5 rounded-[10px] border-[1.5px] border-[#E2DDF5] bg-white dark:bg-[#161725] dark:border-[#34364F] dark:text-white text-sm font-medium text-[#141737] outline-none focus:border-[#7054E8] focus:ring-[3px] focus:ring-[#7054E8]/15 transition-all cursor-pointer"
                >
                  <option value="Work">Work</option>
                  <option value="Personal">Personal</option>
                  <option value="Study">Study</option>
                  <option value="Others">Others</option>
                </select>

                {/* Dropdown Chevron */}
                <svg
                  className="absolute right-3 w-4 h-4 text-[#4C506B] pointer-events-none"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <polyline points="6 9 12 15 18 9" />
                </svg>
              </div>
            </div>
          </div>

          {/* 4. Validation Error */}
          {(errors.taskTitle || errors.dueDate) && (
            <div
              className="flex items-center gap-2 px-3 py-2.25 rounded-[10px] bg-[#FEF2F2] text-[#DC2626] dark:bg-[#3A1F2B] dark:text-[#FCA5A5] text-[13px] font-medium leading-snug"
              role="alert"
            >
              <svg
                className="w-4 h-4 shrink-0"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <circle cx="12" cy="12" r="10" />
                <line x1="12" y1="8" x2="12" y2="12" />
                <line x1="12" y1="16" x2="12.01" y2="16" />
              </svg>

              <span>
                {errors.taskTitle
                  ? errors.taskTitle.message
                  : errors.dueDate
                    ? errors.dueDate.message
                    : null}
              </span>
            </div>
          )}

          {/* 5. Modal Footer */}
          <footer className="flex items-center justify-end gap-2.5 pt-1">
            {/* Cancel Button */}
            <button
              onClick={() => setFormDisplay((prev) => !prev)}
              type="button"
              className="h-10.5 px-4.5 rounded-[10px] bg-[#F3F0FD] text-[#141737] dark:bg-[#2A2B42] dark:text-white dark:hover:bg-[#34364F] text-sm font-semibold hover:bg-[#E7E1FB] active:scale-[0.98] transition-all"
            >
              Cancel
            </button>

            {/* Add Task Button */}
            <button
              type="submit"
              className={`h-10.5 px-4.5 rounded-[10px] ${isEditing ? "bg-[#ffd900]" : "bg-[#7054E8]"} text-white text-sm font-semibold shadow-[0_4px_14px_rgba(112,84,232,0.28)] ${isEditing ? "hover:bg-[#ffa600]" : "hover:bg-[#6044D6]"} hover:shadow-[0_6px_18px_rgba(112,84,232,0.36)] active:scale-[0.98] transition-all flex items-center justify-center gap-1.75`}
            >
              {isEditing ? null : (
                <svg
                  className="w-4 h-4"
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
              )}

              <span>{isEditing ? "Update" : "Add Task"}</span>
            </button>
          </footer>
        </form>
      </section>
    </div>
  );
};

export default Form;
