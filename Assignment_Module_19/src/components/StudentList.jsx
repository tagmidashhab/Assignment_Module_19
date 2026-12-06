import { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import {
  deleteStudent,
  selectFilteredStudents,
  setPage,
} from '../features/students/studentSlice'

export default function StudentList({ onEdit }) {
  const dispatch = useDispatch()
  const students = useSelector(selectFilteredStudents)
  const { page, pageSize } = useSelector((state) => state.students)
  const [toDelete, setToDelete] = useState(null) // bonus: confirmation dialog

  const totalPages = Math.max(1, Math.ceil(students.length / pageSize))
  const currentPage = Math.min(page, totalPages)
  const visible = students.slice((currentPage - 1) * pageSize, currentPage * pageSize)

  if (students.length === 0) return <p className="muted">No students found.</p>

  return (
    <>
      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Email</th>
            <th>Department</th>
            <th>Semester</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {visible.map((s) => (
            <tr key={s.id}>
              <td>{s.id}</td>
              <td>{s.name}</td>
              <td>{s.email}</td>
              <td>{s.department}</td>
              <td>{s.semester}</td>
              <td>
                <div className="row">
                <button onClick={() => onEdit(s)}>Edit</button>
                <button className="danger" onClick={() => setToDelete(s)}>
                  Delete
                </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <div className="row pagination">
        <button disabled={currentPage === 1} onClick={() => dispatch(setPage(currentPage - 1))}>
          ← Prev
        </button>
        <span>
          Page {currentPage} of {totalPages} ({students.length} results)
        </span>
        <button
          disabled={currentPage === totalPages}
          onClick={() => dispatch(setPage(currentPage + 1))}
        >
          Next →
        </button>
      </div>

      {toDelete && (
        <div className="overlay" role="dialog" aria-modal="true">
          <div className="dialog">
            <h3>Delete student?</h3>
            <p>
              Are you sure you want to delete <strong>{toDelete.name}</strong>? This cannot be
              undone.
            </p>
            <div className="row">
              <button
                className="danger"
                onClick={() => {
                  dispatch(deleteStudent(toDelete.id))
                  setToDelete(null)
                }}
              >
                Yes, delete
              </button>
              <button onClick={() => setToDelete(null)}>Cancel</button>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
