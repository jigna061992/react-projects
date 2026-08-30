import React, { useEffect, useState } from "react";

// const oldItems = [
//   {id :1 ,name:'Jigna'},
//   {id :2 ,name:'Ravi'},
//   {id :3 ,name:'Komal'},
//   {id :4 ,name:'Rina'}
// ];
function ArrayDelete(props){
  console.log("Received studentData:", props.studentData);
  // const [items ,setItems] = useState(oldItems);//Pass manually
  const [items, setItems] = useState(props.studentData || []);//dynamically pass 

  function addStudentInfo(){
    setItems([...items ,{id:5,name:"Mona"}]);
    
  }
  return (
    <>
    <p>Array Deletion Method</p>
    <h2>Student Info</h2>
    <div style={{margin:'20px',width:"50%"}}>
      <table style={{ padding :'10px' ,border: '1px solid black'}}>
        <thead style={{ padding :'10px' ,border: '1px solid black'}}>
          <tr>
            <th>Id</th>
            <th>Name</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody style={{ padding :'10px' ,border: '1px solid black'}}>
          {items.map((item) => (
            <tr key = {item.id} style={{ padding :'10px' ,border: '1px solid black'}}>
              <td>{item.id}</td>
              <td>{item.name}</td>
              <td>
                <button>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
    <button style= {{width: '100px'}} 
           onClick={() => addStudentInfo()}>Add</button>
     
    </>
  );

}
export default ArrayDelete;