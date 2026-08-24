const students = [
  {id:1, name:"Jigna" ,course :"React-js" , age:33 ,active : true},
  {id:2, name:"Ravi"  ,course :"Vue-js" , age:34 ,active : true},
  {id:3, name:"Komal" ,course :"javasctipt", age:35 ,active : false},
  {id:4, name:"Reena" ,course :"Laravel", age:36 ,active : true},
  {id:5, name:"Kiran" ,course :"Angular-js", age:30 ,active : false},
  {id:6, name:"Sresh" ,course :"Node-js", age:31 ,active : true},
]
function StudentTable(){
  return (
    <div className = "table-div">
      <table>
        <thead>
          <tr className = "heading-row" >
            <th style={{ padding: '12px' }}>Id</th>
            <th style={{ padding: '12px' }}>Name</th>
            <th style={{ padding: '12px' }}>Course</th>
            <th style={{ padding: '12px' }}>Age</th>
            <th style={{ padding: '12px' }}>Active</th>
          </tr>
          { students.map((student) => 
            <tr key = {student.id} style={{ borderBottom: '1px solid #ddd' }}>
              <td style={{ padding: '12px' }}>{student.id}</td>
              <td style={{ padding: '12px' }}>{student.name}</td> 
              <td style={{ padding: '12px' }}>{student.course}</td>
              <td style={{ padding: '12px' }}>{student.age}</td>
              <td style={{ padding: '12px' }}>{student.active ? "Active" : "Inactive"}</td>
            </tr>
          )}
        </thead>
      </table>
    </div>
  )
}

export default StudentTable;