import React, { useState } from "react";
import Sidebar from "./components/Sidebar";
import Header from "./components/Header";
import TaskList from "./components/TaskList";
import TCard from "./components/TCard";
import Form from "./components/Form";

const App = () => {
  // Form Toggle
  const [formDisplay, setFormDisplay] = useState(false);
  // Create / Update Task Form Toggling
  const [isEditing, setIsEditing] = useState(false);
  // Task Storage Array
  const [tasks, setTasks] = useState(() => {
    return JSON.parse(localStorage.getItem("tasks")) || [];
  });
  // Currently selected Task (on Click)
  const [selectedTask, setSelectedTask] = useState(null);
  // Theme Toggle
  const [isDark, setIsDark] = useState(() => {
    return JSON.parse(localStorage.getItem("isDark")) || false;
  });
  // Search Functionality
  const [search, setSearch] = useState("");
  // Completion Status Filtration
  const [filter, setFilter] = useState("all");
  // Category Filtration
  const [category, setCategory] = useState("all");

  // Search Function
  const matchesSearch = (task) => {
    if (filter === "pending" && task.completed) return false;
    if (filter === "completed" && !task.completed) return false;
    if (category !== "all" && task.category !== category) return false;

    return task.taskTitle.toLowerCase().includes(search.trim().toLowerCase());
  };

  // Theme Toggle Function
  const toggleTheme = () => {
    const newTheme = !isDark;
    setIsDark(newTheme);
    localStorage.setItem("isDark", JSON.stringify(newTheme));
  };
  // DELETE Task Function
  const deleteTask = (id) => {
    let filterTask = tasks.filter((val, index) => {
      return index !== id;
    });
    console.log(filterTask);
    setTasks(filterTask);
    localStorage.setItem("tasks", JSON.stringify(filterTask));
  };
  // Task Completion Status Function
  const toggleTaskStatus = (id) => {
    // Different `updatedTasks` function than the one in `Form.jsx`
    const updatedTasks = tasks.map((task, index) => {
      if (index === id) {
        return {
          ...task,
          completed: !task.completed,
        };
      }
      return task;
    });
    setTasks(updatedTasks);
    localStorage.setItem("tasks", JSON.stringify(updatedTasks));
  };

  console.log(tasks);

  return (
    <div
      className={`flex h-screen ${isDark ? "dark scheme-dark text-[#F1F1F8]" : ""}`}
    >
      <Sidebar
        tasks={tasks}
        filter={filter}
        setFilter={setFilter}
        setCategory={setCategory}
        category={category}
      />

      <main className="w-screen relative overflow-y-auto dark:bg-[#10111A]">
        <Header
          setFormDisplay={setFormDisplay}
          setIsEditing={setIsEditing}
          toggleTheme={toggleTheme}
        />

        {formDisplay ? (
          <Form
            setFormDisplay={setFormDisplay}
            tasks={tasks}
            setTasks={setTasks}
            isEditing={isEditing}
            setIsEditing={setIsEditing}
            selectedTask={selectedTask}
          />
        ) : null}

        <TaskList
          tasks={tasks}
          search={search}
          setSearch={setSearch}
          filter={filter}
          setFilter={setFilter}
        />

        {tasks.length > 0 && !tasks.some(matchesSearch) && (
          <p className="px-8 py-3 text-center bg-[#F9F8FE] dark:bg-[#10111A]">
            No tasks match your search.
          </p>
        )}

        {tasks?.length > 0 ? (
          tasks.map((elem, index) => {
            if (!matchesSearch(elem)) return null;

            return (
              <TCard
                ind={index}
                key={index}
                task={elem}
                setFormDisplay={setFormDisplay}
                setIsEditing={setIsEditing}
                setSelectedTask={setSelectedTask}
                deleteTask={deleteTask}
                toggleTaskStatus={toggleTaskStatus}
              />
            );
          })
        ) : (
          <div className="w-full mx-auto px-8 py-3 bg-[#F9F8FE] dark:bg-[#10111A]">
            <article className="w-full bg-white dark:bg-[#1E2030] border border-[#E8E4F8] dark:border-[#2A2B42] rounded-xl shadow-[0_2px_8px_rgba(20,22,61,0.03)] px-5.5 py-4 flex items-center justify-center">
              <h1>No Tasks Yet...</h1>
            </article>
          </div>
        )}
      </main>
    </div>
  );
};

export default App;
