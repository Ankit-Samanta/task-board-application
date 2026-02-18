import { Droppable, Draggable } from "@hello-pangea/dnd";
import { useTasks } from "../context/TaskContext";
import "../index.css";

const Column = ({
  title,
  status,
  search,
  priorityFilter,
  sortOrder,
}) => {
  const { state, dispatch } = useTasks();

  // 1️⃣ Filter by column status
  let tasks = state.tasks.filter((t) => t.status === status);

  // 2️⃣ Search by title
  if (search) {
    tasks = tasks.filter((task) =>
      task.title.toLowerCase().includes(search.toLowerCase())
    );
  }

  // 3️⃣ Filter by priority
  if (priorityFilter !== "ALL") {
    tasks = tasks.filter(
      (task) => task.priority?.toUpperCase() === priorityFilter
    );
  }

  // 4️⃣ Sort by due date
  if (sortOrder !== "NONE") {
    tasks.sort((a, b) => {
      if (!a.dueDate) return 1;
      if (!b.dueDate) return -1;

      return sortOrder === "ASC"
        ? new Date(a.dueDate) - new Date(b.dueDate)
        : new Date(b.dueDate) - new Date(a.dueDate);
    });
  }

  return (
    <div className="column">
      <h3 className="column-title">{title}</h3>

      <Droppable droppableId={status}>
        {(provided) => (
          <div
            className="task-list"
            ref={provided.innerRef}
            {...provided.droppableProps}
          >
            {tasks.map((task, index) => (
              <Draggable
                key={task.id}
                draggableId={task.id.toString()}
                index={index}
              >
                {(provided) => (
                  <div
                    className="task-card"
                    ref={provided.innerRef}
                    {...provided.draggableProps}
                    {...provided.dragHandleProps}
                    style={provided.draggableProps.style}
                  >
                    <div className="task-info">
                      <strong>{task.title}</strong>
                      <span className={`badge ${task.priority.toLowerCase()}`}>
                        {task.priority}
                      </span>
                      {task.dueDate && (
                        <div className="due-date">
                          Due: {task.dueDate}
                        </div>
                      )}
                    </div>

                    <div className="task-actions">
                      <button
                        className="delete-btn"
                        onClick={() =>
                          dispatch({
                            type: "DELETE_TASK",
                            payload: task.id,
                          })
                        }
                      >
                        ✕
                      </button>

                      <button
                        className="edit-btn"
                        onClick={() => {
                          const newTitle = prompt(
                            "Edit task title",
                            task.title
                          );
                          if (!newTitle) return;

                          dispatch({
                            type: "EDIT_TASK",
                            payload: {
                              id: task.id,
                              title: newTitle,
                            },
                          });
                        }}
                      >
                        Edit
                      </button>
                    </div>
                  </div>
                )}
              </Draggable>
            ))}
            {provided.placeholder}
          </div>
        )}
      </Droppable>
    </div>
  );
};

export default Column;
