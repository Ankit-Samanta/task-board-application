import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { AuthProvider } from "./context/AuthContext";
import { TaskProvider } from "./context/TaskContext";

createRoot(document.getElementById('root')).render(  <AuthProvider>
      <TaskProvider>
        <App />
      </TaskProvider>
    </AuthProvider>)
