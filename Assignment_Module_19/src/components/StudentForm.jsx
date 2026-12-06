import { useEffect, useState } from 'react'
import { useDispatch } from 'react-redux'
import { addStudent, updateStudent } from '../features/students/studentSlice'
import { DEPARTMENTS } from '../features/students/studentAPI'

const empty = { name: '', email: '', department: DEPARTMENTS[0], semester: 1 }

export default function StudentForm({ editing, onDone }) {
  const dispatch = useDispatch()
  const [form, setForm] = useState(empty)
  const [errors, setErrors] = useState({})

  useEffect(() => {
    setForm(editing ?? empty)
    setErrors({})
  }, [editing])

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm((f) => ({ ...f, [name]: name === 'semester' ? Number(value) : value }))
  }

  const validate = () => {
    const e = {}
    if (!form.name.trim()) e.name = 'Name is required'
    if (!/^\S+@\S+\.\S+$/.test(form.email)) e.email = 'Enter a valid email'
    return e
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const v = validate()
    setErrors(v)
    if (Object.keys(v).length) return

    const payload = { ...form, name: form.name.trim(), email: form.email.trim() }
    if (editing) {
      dispatch(updateStudent(payload))
      onDone()
    } else {
      dispatch(addStudent(payload))
      setForm(empty)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="form">
      {editing && <p className="muted">Student ID: {editing.id}</p>}

      <label>
        Name
        <input name="name" value={form.name} onChange={handleChange} />
        {errors.name && <span className="error">{errors.name}</span>}
      </label>

      <label>
        Email
        <input name="email" value={form.email} onChange={handleChange} />
        {errors.email && <span className="error">{errors.email}</span>}
      </label>

      <label>
        Department
        <select name="department" value={form.department} onChange={handleChange}>
          {DEPARTMENTS.map((d) => (
            <option key={d}>{d}</option>
          ))}
        </select>
      </label>

      <label>
        Semester
        <select name="semester" value={form.semester} onChange={handleChange}>
          {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => (
            <option key={n} value={n}>
              {n}
            </option>
          ))}
        </select>
      </label>

      <div className="row">
        <button type="submit" className="primary">
          {editing ? 'Save changes' : 'Add student'}
        </button>
        {editing && <button type="button" onClick={onDone}>Cancel</button>}
      </div>
    </form>
  )
}
