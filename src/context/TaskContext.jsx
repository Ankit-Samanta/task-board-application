import React, { createContext, useContext, useReducer, useEffect } from "react";

const TaskContext = createContext();

const addLog = (logs, message) => {
  const newLog = {
    message,
    time: new Date().toLocaleString(),
  };

  return [newLog, ...logs].slice(0, 5);
};

const initialState = {
  tasks: JSON.parse(localStorage.getItem("tasks")) || [],
  activityLog: JSON.parse(localStorage.getItem("activityLog")) || []
};



function taskReducer(state, action) {
  
  switch (action.type) {
    case "ADD_TASK":
  const addedTasks = [...state.tasks, action.payload];

  const addedLogs = addLog(
    state.activityLog,
    `Task created: ${action.payload.title}`
  );

  return {
    tasks: addedTasks,
    activityLog: addedLogs
  };


  case "EDIT_TASK":
  const editedTasks = state.tasks.map((task) =>
    task.id === action.payload.id
      ? { ...task, title: action.payload.title }
      : task
  );

  const editedLogs = addLog(
    state.activityLog,
    `Task edited: ${action.payload.title}`
  );

  return {
    tasks: editedTasks,
    activityLog: editedLogs
  };

case "DELETE_TASK": {
  const taskToDelete = state.tasks.find(
    (task) => task.id === action.payload
  );

  const remainingTasks = state.tasks.filter(
    (task) => task.id !== action.payload
  );

  const deletedLogs = addLog(
    state.activityLog,
    `Task deleted: ${taskToDelete?.title}`
  );

  return {
    tasks: remainingTasks,
    activityLog: deletedLogs
  };
}


  case "MOVE_TASK": {
  const taskToMove = state.tasks.find(
    (task) => task.id === action.payload.id
  );

  const movedTasks = state.tasks.map((task) =>
    task.id === action.payload.id
      ? { ...task, status: action.payload.status }
      : task
  );

  const movedLogs = addLog(
    state.activityLog,
    `Task moved: ${taskToMove?.title} → ${action.payload.status}`
  );

  return {
    tasks: movedTasks,
    activityLog: movedLogs
  };
}


    default:
      return state;
  }
}

export const TaskProvider = ({ children }) => {
  const [state, dispatch] = useReducer(taskReducer, initialState);

  useEffect(() => {
  localStorage.setItem("tasks", JSON.stringify(state.tasks));
  localStorage.setItem(
    "activityLog",
    JSON.stringify(state.activityLog)
  );
}, [state.tasks, state.activityLog]);


  return (
    <TaskContext.Provider value={{ state, dispatch }}>
      {children}
    </TaskContext.Provider>
  );
};

export const useTasks = () => useContext(TaskContext);
