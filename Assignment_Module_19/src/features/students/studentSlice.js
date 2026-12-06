import { createAsyncThunk, createSelector, createSlice } from '@reduxjs/toolkit'
import { fetchStudentsFromApi } from './studentAPI'

// Task 4: async thunk -> generates pending / fulfilled / rejected actions
export const fetchStudents = createAsyncThunk(
  'students/fetchStudents',
  async (_, { rejectWithValue }) => {
    try {
      return await fetchStudentsFromApi()
    } catch (err) {
      return rejectWithValue(err.message || 'Failed to fetch students')
    }
  },
)

const initialState = {
  items: [],
  status: 'idle', // 'idle' | 'loading' | 'succeeded' | 'failed'
  error: null,
  searchTerm: '',
  departmentFilter: 'All',
  page: 1,
  pageSize: 5,
}

const studentSlice = createSlice({
  name: 'students',
  initialState,
  reducers: {
    addStudent: {
      reducer(state, action) {
        state.items.unshift(action.payload)
      },
      prepare(student) {
        // Unique ID that cannot clash with API ids
        return { payload: { ...student, id: Date.now() } }
      },
    },
    updateStudent(state, action) {
      const index = state.items.findIndex((s) => s.id === action.payload.id)
      if (index !== -1) state.items[index] = action.payload
    },
    deleteStudent(state, action) {
      state.items = state.items.filter((s) => s.id !== action.payload)
    },
    setSearchTerm(state, action) {
      state.searchTerm = action.payload
      state.page = 1
    },
    setDepartmentFilter(state, action) {
      state.departmentFilter = action.payload
      state.page = 1
    },
    setPage(state, action) {
      state.page = action.payload
    },
    // Used by the RTK Query bonus button to put its data into the same store
    setStudents(state, action) {
      state.items = action.payload
      state.status = 'succeeded'
      state.error = null
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchStudents.pending, (state) => {
        state.status = 'loading'
        state.error = null
      })
      .addCase(fetchStudents.fulfilled, (state, action) => {
        state.status = 'succeeded'
        state.items = action.payload
      })
      .addCase(fetchStudents.rejected, (state, action) => {
        state.status = 'failed'
        state.error = action.payload || action.error.message
      })
  },
})

export const {
  addStudent,
  updateStudent,
  deleteStudent,
  setSearchTerm,
  setDepartmentFilter,
  setPage,
  setStudents,
} = studentSlice.actions

// Selectors
export const selectStudentState = (state) => state.students
export const selectAllStudents = (state) => state.students.items

export const selectFilteredStudents = createSelector(
  [selectAllStudents, (s) => s.students.searchTerm, (s) => s.students.departmentFilter],
  (items, term, dept) => {
    const q = term.trim().toLowerCase()
    return items.filter(
      (s) =>
        (dept === 'All' || s.department === dept) &&
        (q === '' || s.name.toLowerCase().includes(q)),
    )
  },
)

export default studentSlice.reducer
