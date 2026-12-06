# Student Management Dashboard

A student management dashboard built with **React (Vite)** and **Redux Toolkit**. Student data lives in a global Redux store, and the initial list is fetched from a public API (JSONPlaceholder) using `createAsyncThunk()`.

## Features

- **Add** a new student (ID, name, email, department, semester) with form validation
- **View** all students in a table
- **Update** a student's information
- **Delete** a student, with a confirmation dialog
- **Search** students by name
- **Filter** by department
- **Pagination** of the student list (5 per page)
- **API integration** with `createAsyncThunk()` showing loading, error and success states (`pending` / `fulfilled` / `rejected`)
- **RTK Query** alternative: the "Reload (RTK Query)" button loads the same data through `createApi()`
- Redux DevTools support for inspecting state and actions

## Technologies Used

- React 19 + Vite
- Redux Toolkit (`configureStore`, `createSlice`, `createAsyncThunk`, `createSelector`, RTK Query)
- React-Redux (`Provider`, `useSelector`, `useDispatch`)
- Plain CSS

## Installation

```bash
git clone <your-repo-url>
cd student-management-dashboard
npm install
npm run dev
```

Then open the URL shown in the terminal (usually http://localhost:5173).

Production build: `npm run build` then `npm run preview`.

## Project Structure

```
src/
├── app/
│   └── store.js
├── features/
│   └── students/
│       ├── studentSlice.js
│       └── studentAPI.js
├── components/
│   ├── StudentList.jsx
│   ├── StudentForm.jsx
│   └── StudentSearch.jsx
├── App.jsx
└── main.jsx
```

## Using Redux DevTools

Install the [Redux DevTools browser extension](https://github.com/reduxjs/redux-devtools), open the app, and open DevTools → **Redux** tab. You will see `students/fetchStudents/pending` followed by `fulfilled` (or `rejected`), then every add/update/delete/search action with state diffs.

## Notes on the API

JSONPlaceholder (`/users`) has no student fields, so each user is mapped to a student: `id`, `name` and `email` come from the API, while `department` and `semester` are derived from the user ID. Changes made in the app (add, edit, delete) are kept in Redux state only and reset when the data is reloaded.

## Screenshots

| Student list | Search + department filter |
| --- | --- |
| ![List](screenshots/01-student-list.png) | ![Filter](screenshots/02-search-and-filter.png) |

| Student added | Delete confirmation |
| --- | --- |
| ![Added](screenshots/03-added-student.png) | ![Delete](screenshots/04-delete-confirmation.png) |

| Pagination |
| --- |
| ![Pagination](screenshots/05-pagination.png) |
