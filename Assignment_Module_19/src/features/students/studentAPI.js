import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react'

export const API_URL = 'https://jsonplaceholder.typicode.com/users'

export const DEPARTMENTS = [
  'Computer Science',
  'Electrical Engineering',
  'Business Administration',
  'Mathematics',
  'Physics',
]

// JSONPlaceholder returns "users". We map them to the student shape used by the app.
export const mapUserToStudent = (user) => ({
  id: user.id,
  name: user.name,
  email: user.email.toLowerCase(),
  department: DEPARTMENTS[(user.id - 1) % DEPARTMENTS.length],
  semester: ((user.id - 1) % 8) + 1,
})

// Plain fetch helper used by createAsyncThunk (studentSlice.js)
export async function fetchStudentsFromApi() {
  const response = await fetch(API_URL)
  if (!response.ok) {
    throw new Error(`Request failed with status ${response.status}`)
  }
  const users = await response.json()
  return users.map(mapUserToStudent)
}

// Bonus: RTK Query version of the same request
export const studentsApi = createApi({
  reducerPath: 'studentsApi',
  baseQuery: fetchBaseQuery({ baseUrl: 'https://jsonplaceholder.typicode.com/' }),
  endpoints: (builder) => ({
    getStudents: builder.query({
      query: () => 'users',
      transformResponse: (users) => users.map(mapUserToStudent),
    }),
  }),
})

export const { useLazyGetStudentsQuery } = studentsApi
