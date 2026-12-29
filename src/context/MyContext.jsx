import { createContext, useState } from "react";

// Setup our empty store
export const MyAgenda = createContext();

// Setup Our provider who handles our data & serves customers
export const MyAgendaContextProvider = ({ children }) => {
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

  return (
    <MyAgenda.Provider
      value={{
        formDisplay,
        setFormDisplay,
        isEditing,
        setIsEditing,
        tasks,
        setTasks,
        selectedTask,
        setSelectedTask,
        isDark,
        setIsDark,
        search,
        setSearch,
        filter,
        setFilter,
        category,
        setCategory,
      }}
    >
      {children}
    </MyAgenda.Provider>
  );
};
