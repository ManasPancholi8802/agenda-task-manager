import React, { useState } from "react";
import Sidebar from "./components/Sidebar";
import Header from "./components/Header";
import TaskList from "./components/TaskList";
import TCard from "./components/TCard";
import Form from "./components/Form";

const App = () => {
  const [formDisplay, setFormDisplay] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [tasks, setTasks] = useState(() => {
    return JSON.parse(localStorage.getItem("tasks")) || [];
  });
  const [selectedTask, setSelectedTask] = useState(null);

  const deleteTask = (id) => {
    let filterTask = tasks.filter((val, index) => {
      return index !== id;
    });
    console.log(filterTask);
    setTasks(filterTask);
    localStorage.setItem("tasks", JSON.stringify(filterTask));
  };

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
    <div className="flex h-screen">
      <Sidebar tasks={tasks} />

      <main className="w-screen relative">
        <Header setFormDisplay={setFormDisplay} setIsEditing={setIsEditing} />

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

        <TaskList tasks={tasks} />

        {tasks?.length > 0 ? (
          tasks.map((elem, index) => {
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
          <div className="w-full mx-auto px-8 py-3 bg-[#F9F8FE]">
            <article className="w-full bg-white border border-[#E8E4F8] rounded-xl shadow-[0_2px_8px_rgba(20,22,61,0.03)] px-5.5 py-4 flex items-center justify-center">
              <h1>No Tasks Yet...</h1>
            </article>
          </div>
        )}
      </main>
    </div>
  );
};

export default App;
