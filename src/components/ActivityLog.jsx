import { useTasks } from "../context/TaskContext";
import "../index.css";

const ActivityLog = () => {
  const { state } = useTasks();

  return (
    <div className="activity-log">
      <h3 className="activity-title">Activity Log</h3>

      {state.activityLog.length === 0 && (
        <p className="empty-log">No recent activity</p>
      )}

      <ul className="log-list">
        {state.activityLog.map((log, index) => (
          <li key={index} className="log-item">
            <span className="log-message">{log.message}</span>
            <small className="log-time">{log.time}</small>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default ActivityLog;
