import { configureStore } from '@reduxjs/toolkit'
import studentReducer from '../features/students/studentSlice'
import { studentsApi } from '../features/students/studentAPI'

// Redux DevTools is enabled automatically by configureStore in development.
export const store = configureStore({
  reducer: {
    students: studentReducer,
    [studentsApi.reducerPath]: studentsApi.reducer,
  },
  middleware: (getDefault) => getDefault().concat(studentsApi.middleware),
})
