import { useState } from "react";
import { DragDropContext } from "@hello-pangea/dnd";
import { useAuth } from "../context/AuthContext";
import { useTasks } from "../context/TaskContext";
import TaskForm from "../components/TaskForm";
import Column from "../components/Column";
import ActivityLog from "../components/ActivityLog";
import "../index.css";

const Board = () => {
  const { logout } = useAuth();
  const { dispatch } = useTasks();

  const [search, setSearch] = useState("");
  const [priorityFilter, setPriorityFilter] = useState("ALL");
  const [sortOrder, setSortOrder] = useState("NONE");

  const handleDragEnd = (result) => {
    if (!result.destination) return;

    const { draggableId, destination } = result;

    dispatch({
      type: "MOVE_TASK",
      payload: {
        id: Number(draggableId),
        status: destination.droppableId,
      },
    });
  };

  return (
    <div className="board-container">
      {/* ===== Header ===== */}
      <div className="board-header">
        <h2>Task Board</h2>
        <button className="logout-btn" onClick={logout}>
          Logout
        </button>
      </div>

      {/* ===== Task Form ===== */}
      <TaskForm />

      {/* ===== Filters ===== */}
      <div className="filters">
        <input
          className="filter-input"
          type="text"
          placeholder="Search by title..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <select
          className="filter-select"
          value={priorityFilter}
          onChange={(e) => setPriorityFilter(e.target.value)}
        >
          <option value="ALL">All Priorities</option>
          <option value="HIGH">High</option>
          <option value="MEDIUM">Medium</option>
          <option value="LOW">Low</option>
        </select>

        <select
          className="filter-select"
          value={sortOrder}
          onChange={(e) => setSortOrder(e.target.value)}
        >
          <option value="NONE">No Sorting</option>
          <option value="ASC">Due Date ↑</option>
          <option value="DESC">Due Date ↓</option>
        </select>

        <button
          className="reset-btn"
          onClick={() => {
            setSearch("");
            setPriorityFilter("ALL");
            setSortOrder("NONE");
          }}
        >
          Reset
        </button>
      </div>

      {/* ===== Columns ===== */}
      <DragDropContext onDragEnd={handleDragEnd}>
        <div className="columns">
          <Column
            title="Todo"
            status="todo"
            search={search}
            priorityFilter={priorityFilter}
            sortOrder={sortOrder}
          />
          <Column
            title="Doing"
            status="doing"
            search={search}
            priorityFilter={priorityFilter}
            sortOrder={sortOrder}
          />
          <Column
            title="Done"
            status="done"
            search={search}
            priorityFilter={priorityFilter}
            sortOrder={sortOrder}
          />
        </div>
      </DragDropContext>

      {/* ===== Activity Log ===== */}
      <ActivityLog />
    </div>
  );
};

export default Board;
