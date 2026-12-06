import { useDispatch, useSelector } from 'react-redux'
import { setSearchTerm, setDepartmentFilter } from '../features/students/studentSlice'
import { DEPARTMENTS } from '../features/students/studentAPI'

export default function StudentSearch() {
  const dispatch = useDispatch()
  const { searchTerm, departmentFilter } = useSelector((state) => state.students)

  return (
    <div className="row filters">
      <input
        type="search"
        placeholder="Search by name…"
        value={searchTerm}
        onChange={(e) => dispatch(setSearchTerm(e.target.value))}
      />
      <select
        value={departmentFilter}
        onChange={(e) => dispatch(setDepartmentFilter(e.target.value))}
      >
        <option value="All">All departments</option>
        {DEPARTMENTS.map((d) => (
          <option key={d} value={d}>
            {d}
          </option>
        ))}
      </select>
    </div>
  )
}
