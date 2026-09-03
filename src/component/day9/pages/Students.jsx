import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import '../css/student.css'

// Day 8 ni jem j: useEffect ma fetch call, useState ma data store,
// pachi .map() thi render — ahi bas ek row extra add thay che,
// dareke row ma "View Details" no Link jaay che dynamic route par.
const API_URL = 'https://jsonplaceholder.typicode.com/users'

function Students() {
  const [students, setStudents] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    fetch(API_URL)
      .then((res) => {
        if (!res.ok) throw new Error('Failed to fetch students')
        return res.json()
      })
      .then((data) => setStudents(data))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false))
  }, [])

  if (loading) return <div className="page">Loading students...</div>
  if (error) return <div className="page">Error: {error}</div>

  return (
    <div className="page">
      <h1>Students</h1>
      <table className="students-table">
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Email</th>
            <th>Phone</th>
            <th>View Details</th>
          </tr>
        </thead>
        <tbody>
          {students.map((student) => (
            <tr key={student.id}>
              <td>{student.id}</td>
              <td>{student.name}</td>
              <td>{student.email}</td>
              <td>{student.phone}</td>
              <td>
               
                <Link to={`/students/${student.id}`}>View Details</Link>
               {/* <Link to={`/students/${student}`}>View Details</Link> */}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export default Students
