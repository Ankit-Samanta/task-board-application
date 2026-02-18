import { useState } from "react";
import { useTasks } from "../context/TaskContext";
import "../index.css"; // make sure this is imported once somewhere (usually main.jsx)

const TaskForm = () => {
  const { dispatch } = useTasks();

  const [title, setTitle] = useState("");
  const [priority, setPriority] = useState("Low");
  const [dueDate, setDueDate] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim()) return;

    dispatch({
      type: "ADD_TASK",
      payload: {
        id: Date.now(),
        title,
        priority,
        dueDate,
        status: "todo",
        createdAt: new Date().toISOString(),
      },
    });

    setTitle("");
    setPriority("Low");
    setDueDate("");
  };

  return (
    <form className="task-form" onSubmit={handleSubmit}>
      <input
        className="task-input"
        placeholder="Task title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <select
        className="task-select"
        value={priority}
        onChange={(e) => setPriority(e.target.value)}
      >
        <option>Low</option>
        <option>Medium</option>
        <option>High</option>
      </select>

      <input
        className="task-input"
        type="date"
        value={dueDate}
        onChange={(e) => setDueDate(e.target.value)}
      />

      <button className="task-button">Add Task</button>
    </form>
  );
};

export default TaskForm;
