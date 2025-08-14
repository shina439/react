import React, { useState } from "react";
import "./App.css";

function App() {
  const [task, setTask] = useState("");        // For the input field
  const [tasks, setTasks] = useState([]);      // To store all tasks

  // Add a new task
  const handleAddTask = () => {
    if (task.trim() === "") return;            // Ignore empty tasks
    setTasks([...tasks, { text: task, completed: false }]);
    setTask("");
  };

  // Delete a task
  const handleDeleteTask = (index) => {
    const newTasks = tasks.filter((_, i) => i !== index);
    setTasks(newTasks);
  };

  // Toggle task completion
  const handleToggleComplete = (index) => {
    const newTasks = tasks.map((t, i) => {
      if (i === index) return { ...t, completed: !t.completed };
      return t;
    });
    setTasks(newTasks);
  };

  return (
    <div className="App">
      <h1>My To-Do List</h1>
      <input
        type="text"
        value={task}
        onChange={(e) => setTask(e.target.value)}
        placeholder="Enter a new task"
      />
      <button onClick={handleAddTask}>Add</button>

      <ul>
        {tasks.map((t, index) => (
          <li key={index} style={{ textDecoration: t.completed ? "line-through" : "none" }}>
            {t.text}
            <button onClick={() => handleToggleComplete(index)}>
              {t.completed ? "Undo" : "Done"}
            </button>
            <button onClick={() => handleDeleteTask(index)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
