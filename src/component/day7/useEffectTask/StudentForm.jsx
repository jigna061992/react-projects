import { useState ,useEffect } from "react";

//Add Student Data to LocalStorage with UseEffect 
//After Refreshing page -Data display before saved from localStorage 
const initialFormState = {
  studentName :'',
  email:'',
  age:''
}
function StudentForm(){
  const [form ,setForm] =useState(initialFormState);
  const[submitedStudentData ,setsubmtedStudentData ] =useState(()=>{
    const saved = localStorage.getItem('studentData');
    return saved ? JSON.parse(saved) : [];
  })
function handleChange(e){
  const name = e.target.name;
  const value = e.target.value;

  setForm((prevForm) => ({...prevForm ,[name]: value}));
}
 function handleSubmit(e){
  e.preventDefault();
  //  console.log(`Submitted data : ${form.studentName} ,${form.email},${form.age}` );
  // setsubmtedStudentData(form);// dont set old+new form but always set last updated form 
  // console.log(submitedStudentData);//dont show o/p here in console because state is on batch so run after re render
  {/*setsubmtedStudentData((prevForm)=> (
    [...prevForm ,form]
  ));*/} //now set submitedStudentData is updated form means oldobject of form and new object of form 
    
    //now add id to each student Object field
    
    const newStudentForm = {id:Date.now(), ...form}
    //like - {id:11213345,studentName:'jigna} ,email:'...@',age:22}
    setsubmtedStudentData((prevForm) => ([...prevForm ,newStudentForm]));

}
//to show o/p of submitedStudentData we use effect 
useEffect(() => {
  console.log(submitedStudentData);
}, [submitedStudentData]);
//  useEffect(()=>{
//   console.log('run only once when mount');
//  },[]);
//   useEffect(()=>{
//   console.log('run many times when render ');
//  });
 useEffect(()=>{
  localStorage.setItem('studentData',JSON.stringify(submitedStudentData));
 },[submitedStudentData]);
  return(
    <>
    
    <div className = "container">
      <h2>Student Info With UseEffect</h2>
      <form className="form-container" onSubmit={handleSubmit}>
        <div className="form-field">
          <label className="form-label">Student Name:</label>
          <input type ="text"
            name="studentName"
            value={form.studentName}
            onChange={handleChange}/>
        </div>

        <div className="form-field">
          <label className="form-label">Email:</label>
          <input type ="email"
            name="email"
            value={form.email}
            onChange={handleChange}/>
        </div>

        <div className="form-field">
          <label className="form-label">Age:</label>
          <input type ="number"
            name="age"
            value={form.age}
            onChange={handleChange}/>
        </div>
        <button>Submit</button>
      </form>
    </div>
   
  
    </>
  )
    
}
export default StudentForm;