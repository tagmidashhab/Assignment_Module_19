import { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { fetchStudents, setStudents } from './features/students/studentSlice'
import { useLazyGetStudentsQuery } from './features/students/studentAPI'
import StudentForm from './components/StudentForm'
import StudentSearch from './components/StudentSearch'
import StudentList from './components/StudentList'

export default function App() {
  const dispatch = useDispatch()
  const { status, error, items } = useSelector((state) => state.students)
  const [editing, setEditing] = useState(null)
  const [triggerRtkQuery, { isFetching }] = useLazyGetStudentsQuery()

  useEffect(() => {
    if (status === 'idle') dispatch(fetchStudents())
  }, [status, dispatch])

  const loadWithRtkQuery = async () => {
    const result = await triggerRtkQuery()
    if (result.data) dispatch(setStudents(result.data))
  }

  return (
    <div className="container">
      <header>
        <h1>🎓 Student Management Dashboard</h1>
        <p className="muted">{items.length} students in store</p>
      </header>

      <section className="card">
        <h2>{editing ? 'Update Student' : 'Add Student'}</h2>
        <StudentForm editing={editing} onDone={() => setEditing(null)} />
      </section>

      <section className="card">
        <div className="row between">
          <h2>Students</h2>
          <div className="row">
            <button onClick={() => dispatch(fetchStudents())} disabled={status === 'loading'}>
              Reload (createAsyncThunk)
            </button>
            <button onClick={loadWithRtkQuery} disabled={isFetching}>
              {isFetching ? 'Loading…' : 'Reload (RTK Query)'}
            </button>
          </div>
        </div>

        <StudentSearch />

        {status === 'loading' && <p className="info">Loading students…</p>}
        {status === 'failed' && <p className="error">Error: {error}</p>}
        {status === 'succeeded' && <StudentList onEdit={setEditing} />}
      </section>
    </div>
  )
}
