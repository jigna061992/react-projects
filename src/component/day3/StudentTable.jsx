import { useState } from 'react';

// const students = [
//   {id:1, name:"Jigna" ,course :"React-js" , age:33 ,status : true},
//   {id:2, name:"Ravi"  ,course :"Vue-js" , age:34 ,status : false},
//   {id:3, name:"Komal" ,course :"javasctipt", age:35 ,status : false},
//   {id:4, name:"Reena" ,course :"Laravel", age:36 ,status : true},
//   {id:5, name:"Kiran" ,course :"Angular-js", age:30 ,status : false},
//   {id:6, name:"Sresh" ,course :"Node-js", age:31 ,status : true},
// ];
function StudentTable(){

  const [students ,setStudent ] = useState([
  {id:1, name:"Jigna" ,course :"React-js" , age:33 ,status : true},
  {id:2, name:"Ravi"  ,course :"Vue-js" , age:34 ,status : false},
  {id:3, name:"Komal" ,course :"javasctipt", age:35 ,status : false},
  {id:4, name:"Reena" ,course :"Laravel", age:36 ,status : true},
  {id:5, name:"Kiran" ,course :"Angular-js", age:30 ,status : false},
  {id:6, name:"Sresh" ,course :"Node-js", age:31 ,status : true},
]);

  // const [Stat ,setStatus] = useState(true);
  
//   function updateStatus(stuObj){
//     if(stuObj.status === true){
//       setStatus(!Stat);
//     }
//     else{
//       setStatus(Stat);
//     }
    
// }
  function updateStatus(id){
  
  setStudent((preStudents) =>
    preStudents.map((stud)=>
      stud.id === id ? {...stud,status:!stud.status } : stud
    )
  )
}
  return (
    <div className = "table-div">
      <table>
        <thead>
          <tr className = "heading-row" >
            <th style={{ padding: '12px' }}>Id</th>
            <th style={{ padding: '12px' }}>Name</th>
            <th style={{ padding: '12px' }}>Course</th>
            <th style={{ padding: '12px' }}>Age</th>
            <th style={{ padding: '12px' }}>Status</th>
          </tr>
        </thead>
        <tbody>
          { students.map((student) => 
            <tr key = {student.id} style={{ borderBottom: '1px solid #ddd' }}>
              <td style={{ padding: '12px' }}>{student.id}</td>
              <td style={{ padding: '12px' }}>{student.name}</td> 
              <td style={{ padding: '12px' }}>{student.course}</td>
              <td style={{ padding: '12px' }}>{student.age}</td>
              <td style={{ padding: '12px' }}>
                {/* <button onClick = {() => updateStatus(student)}>
                  {student.status === Stat ? 'Active' : 'Inactive'}
                </button> */}
                <button onClick = {() => updateStatus(student.id)}>
                  {student.status === true ? 'Active' : 'Inactive'}
                </button>
                </td>
            </tr>
          )}
          </tbody>
      </table>
    </div>
  )
}

export default StudentTable;