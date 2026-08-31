function StudentTable({ students ,onDelete ,onEdit ,toggleStatus }) {
  if (students.length === 0) {
    return <p>No students registered yet.</p>;
  }

  return (
    <table className="student-table">
      <thead>
        <tr>
          <th>Id</th>
          <th>Name</th>
          <th>Email</th>
          <th>Age</th>
          <th>Course</th>
          <th>Gender</th>
          <th>Status</th>
          <th>Action</th>
        </tr>
      </thead>
      <tbody>
        {students.map((student) => (
          <tr key={student.id}>
            <td>{student.id}</td>
            <td>{student.studentName}</td>
            <td>{student.email}</td>
            <td>{student.age}</td>
            <td>{student.course}</td>
            <td>{student.gender}</td>
            <td>
              <button onClick={() => toggleStatus(student.id)}>
                {student.status? 'Active' : "Inctive"}
              </button>
            </td>
           
            <td>
              <button onClick={() => onEdit(student)}>Edit</button>

               <button onClick={() => onDelete(student.id)}>
                Delete
              </button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export default StudentTable;