# Daybook — To-Do List Application (MERN + Axios + Tailwind CSS)

A calm, full-stack **To-Do List** app built with **React.js, Tailwind CSS v4, Axios, Node.js, Express.js, MongoDB, and Mongoose**.

---

## Features

- **Full CRUD with MongoDB & Mongoose** — Create, read, update, toggle completion, delete individual tasks, and clear all completed tasks.
- **Axios API Client** (`frontend/src/api/todoApi.js`) — Central `axios.create()` instance with response interceptor error normalization.
- **Priorities, Categories & Due Dates** — `high` / `medium` / `low` priorities, 6 categories (`Personal`, `Work`, `Study`, `Errands`, `Health`, `Other`), overdue/due-today indicators.
- **Filtering, Search & Sorting** — Status tabs (`All` / `Active` / `Completed`), debounced search, priority & category dropdowns, and sorting (`Newest`, `Oldest`, `Priority`, `Due Date`).
- **Live Stats & Progress Bar** — Real-time Active, Done, Total, and Overdue counters synced from the backend.
- **Eye-Friendly Soft Theme** — Soft oatmeal/cream/sage light mode + warm charcoal dark mode toggle.
- **Single-Command `npm run dev`** — Starts both backend (`:5001`) and frontend (`:5175`) together from either the root folder or `frontend/`.

---

## REST API Endpoints

Base URL: `http://localhost:5001/api`

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `GET` | `/health` | Server & MongoDB connection status |
| `GET` | `/todos` | List tasks (`status`, `priority`, `category`, `search`, `sort`) + `stats` |
| `GET` | `/todos/:id` | Fetch single task |
| `POST` | `/todos` | Create task |
| `PUT` | `/todos/:id` | Update task fields |
| `PATCH` | `/todos/:id/toggle` | Toggle `completed` status |
| `DELETE` | `/todos/completed` | Delete all completed tasks |
| `DELETE` | `/todos/:id` | Delete a single task |

---

## Run Locally (One Command)

Run `npm run dev` from **either** the project root **or** `frontend/`:

```cmd
git clone https://github.com/your-username/to-do-list-app.git
cd to-do-list-app
npm run install:all
npm run dev
```

- Frontend UI: **`http://localhost:5175`** *(separate from your Expense Tracker on `:5173` and Portfolio on `:5174`)*
- Backend API: **`http://localhost:5001/api`** *(separate from Expense Tracker on `:5000`)*
- Database: `mongodb://127.0.0.1:27017/todo_list_app`

### Other Useful Commands

- Seed 8 sample tasks: `npm run seed`
- Production build: `npm run build`
- Backend only: `npm run dev:backend`
- Frontend only: `npm run dev:frontend`
