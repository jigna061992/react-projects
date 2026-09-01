function StudentDataTable({students ,onDelete ,onEdit}){
  return (
    <>
    <div>
      <h2>Student Information</h2>
      <div>
        <table>
          <thead>
            <tr>
              <th>Id</th>
              <th>Name</th>
              <th>Email</th>
              <th>Age</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {students.map((student)=>
            <tr key={student.id}>
              <td>{student.id}</td>
              <td>{student.studentName}</td>
              <td>{student.email}</td>
              <td>{student.age}</td>
              <td>{student.isDelete}</td>
                
              <td>
                <button onClick={() => onEdit(student)}>
                    {student.isEdit ? "Edited" : "Edit"}
                </button>
                  <button onClick={() => onDelete(student.id)}>
                    {student.isDelete ? "Deleted" : "Delete"}
                  </button>
              </td>
            </tr>)}
            
          </tbody>

        </table>
       </div>
    </div>
    </>
  )
}
export default StudentDataTable;