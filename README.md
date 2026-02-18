# Task Board Application

A frontend Task Board application built using React.  
This project was created as part of a Frontend Internship assignment.

---

## 🔗 Live Demo

 Deployed URL:  
https://task-board-application-peach.vercel.app/

---

## 🛠 Tech Stack

- React
- React Router
- Context API + useReducer
- @hello-pangea/dnd (Drag & Drop)
- Plain CSS
- LocalStorage / SessionStorage

---

## Login Details (Static Auth)

- **Email:** intern@demo.com  
- **Password:** intern123  

Features:
- Error handling for invalid credentials
- Remember Me functionality
- Logout
- Protected routes

---

##  Features

### Task Board
- Fixed columns: **Todo, Doing, Done**
- Create, Edit, Delete tasks
- Drag & Drop tasks between columns
- Task fields:
  - Title (required)
  - Priority (Low / Medium / High)
  - Due Date
  - Created At

### Filters & Search
- Search tasks by title
- Filter by priority
- Sort by due date (empty dates shown last)
- Reset filters

### Persistence
- Tasks persist using LocalStorage
- Login state stored using LocalStorage / SessionStorage
- Safe handling of empty storage
- Reset functionality

### Activity Log
Tracks:
- Task created
- Task edited
- Task moved
- Task deleted

---

## Basic Tests (Manual)

The following basic tests were performed:

1. **Task Creation Test**
   - Add a task with title and priority
   - Verify task appears in Todo column
   - Refresh page → task persists

2. **Drag & Drop Test**
   - Drag task from Todo → Doing → Done
   - Verify task status updates correctly
   - Refresh page → status persists

3. **Delete Task Test**
   - Delete a task
   - Verify task is removed from board
   - Check activity log entry

---

##  Setup Instructions

```bash
git clone <repository-url>
cd task-board
npm install
npm run dev
