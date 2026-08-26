import { useState } from 'react';
const students = [
  {id:1, name:"Jigna" ,course :"React-js" , age:33 },
  {id:2, name:"Ravi"  ,course :"Vue-js" , age:34 },
  {id:3, name:"Komal" ,course :"javasctipt", age:35},
  {id:4, name:"Reena" ,course :"Laravel", age:36 },
  {id:5, name:"Kiran" ,course :"Angular-js", age:30},
  {id:6, name:"Sresh" ,course :"Node-js", age:31},
];

function StudentState(){
  const [status ,setStatus] = useState({
    1: true,
    2: false,
    3: true,
    4: false,
    5: false,
    6: true
  });
  // Toggle function - jyare button click thay tyare aa call thase
  const toggleStatus = (id) => {
    setStatus((prevStatus) => ({
      ...prevStatus,           // baki badha students nu status jem nu tem rakho
      [id]: !prevStatus[id],   // fakt aa ek student nu status flip karo
    }));
  };
  return (
    <>
    <div>
      <table>
        <thead>
          <tr>
            <th>id</th>
            <th>Name</th>
            <th>Course</th>
            <th>Age</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          {students.map((student) =>
            <tr key ={student.id}>
              <td>{student.id}</td>
              <td>{student.name}</td>
              <td>{student.course}</td>
              <td>{student.age}</td>
              <td>
                <button onClick={ () => toggleStatus(student.id)}>
                  {status[student.id] ? 'Active':"Inactive"}
                </button>
              </td>
            </tr>
          )}
         
        </tbody>
      </table>
    </div>
    </>
  );
}

export default StudentState;