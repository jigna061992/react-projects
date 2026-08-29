import { useState } from 'react';
import './StudentRegistrationForm.css'
import StudentInfoTable from './StudentInfoTable'

const initialFormState = {
  studentName: "",
  email: "",
  age: "",
  course: "",
  gender: "",
};


function RegistrationForm(){
  const [formData ,setFormData] =useState(initialFormState);
  // const [submitFormData ,setSubmitFormData] =useState(null);
  const [ submitFormData ,setSubmitFormData] = useState(() => {
    const studentData = localStorage.getItem('studentFormData'); 
    return studentData ? JSON.parse(studentData) : null;
  });


  function hamdleChange(e){
    // console.log(e.target);
    const {name,value} = e.target;
    // console.log(name ,value);
    setFormData((prevFormData)=>({
      ...prevFormData,
      [name] :value
    }))
  }
  function handleSubmit(e){
     e.preventDefault();
    //  onAddStudent(formData);   
    setSubmitFormData(formData);
    localStorage.setItem('studentFormData',JSON.stringify(formData));
    //store this data to Localstorage as Browser Storage
    setFormData(initialFormState);

  }
  return (
    <>
    <div className="form-container">
    <h2 className="form-title">Student Registraion Form</h2>
    <form className="registration-form" onSubmit={handleSubmit}>
      <div className="form-group">
        <label className="form-label">Student Name</label>
          <input type='text'
            name ="studentName"
            value = {formData.studentName} 
            onChange={hamdleChange}
          />
      </div>

      <div className="form-group">
      <label className="form-label">Email</label>
          <input type='email'
            name ="email"
            value ={formData.email} 
            onChange={hamdleChange}
          />
      </div>

      <div className="form-group">
        <label className="form-label">Age</label>
          <input type="number"
            name ="age"
            value = {formData.age}
            onChange={hamdleChange}/>
      </div>

      <div className="form-group">
      <label className="form-label">Course:</label>
        <select name = 'course' 
            value={formData.course} 
            onChange={hamdleChange}>
         
          <option value="Javascript">Javascript</option>
          <option value="html">Html</option>
          <option value="react">React</option>
        </select>
    </div>

      <div className="form-group">
        <label className="form-label">Gender</label>
        <div className="radio-group">
       
        <label className="radio-label">Male</label>
        <input type='radio'
          name ="gender"
          value = "male"
          checked = {formData.gender === "male"}
          onChange={hamdleChange} />
          {/* true or false */}
        

        <label className="radio-label">Female</label>
        <input type='radio'
          name ="gender"
          value = "female"
          checked = {formData.gender === "female"}
          onChange={hamdleChange} />
        

        <label className="radio-label">Other</label>
        <input type='radio'
          name ="gender"
          value = "other"
          checked = {formData.gender === "other"}
          onChange={hamdleChange} />
        
        </div>
      </div>
    <button type="submit" className="submit-btn" style ={{width :'100px'}}>
          Submit
    </button>
  
  </form>
  
  { submitFormData && 
  <div className="result-box">
    <h3 className="result-title">Registered Student Info</h3>
    <p>{submitFormData.studentName}</p>
    <p>{submitFormData.email}</p>
    <p>{submitFormData.age}</p>
    <p>{submitFormData.course}</p>
    <p>{submitFormData.gender}</p>
    </div>}
  
    </div>
    <StudentInfoTable students={submitFormData} />
    </>
  );
  
}
 
export default RegistrationForm;