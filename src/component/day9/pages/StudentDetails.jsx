import { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import '../css/studentDetail.css'

const API_URL = 'https://jsonplaceholder.typicode.com/users'

function StudentDetails() {
 
  const { id } = useParams()

  const [student, setStudent] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    setLoading(true)
    fetch(`${API_URL}/${id}`)
      .then((res) => {
        if (!res.ok) throw new Error('Student not found')
        return res.json()
      })
      .then((data) => setStudent(data))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false))
    // id badlay tyare (bija student par jaay tyare) fari fetch thay,
    // etle dependency array ma [id] aapyu che.
  }, [id])

  if (loading) return <div className="details-status">Loading student details...</div>
  if (error) return <div className="details-status">Error: {error}</div>
  if (!student) return null

  return (
    <div className="details-page">
      <Link to="/students" className="back-link">&larr; Back to Students</Link>
      <h1>{student.name}</h1>
      <ul className="details-list">
        <li>
          <strong>Email:</strong> {student.email}
        </li>
        <li>
          <strong>Phone:</strong> {student.phone}
        </li>
        <li>
          <strong>Website:</strong> {student.website}
        </li>
        <li>
          <strong>Company:</strong> {student.company?.name}
        </li>
        <li>
          <strong>Address:</strong> {student.address?.street}, {student.address?.suite},{' '}
          {student.address?.city} - {student.address?.zipcode}
        </li>
      </ul>
    </div>
  )
}

export default StudentDetails
