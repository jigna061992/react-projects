import { useState, useEffect } from 'react';
import StudentTable from './StudentTable';
import './formData.css'

const initialFormState = {
  studentName: "",
  email: "",
  age: "",
  course: "",
  gender: "",
  status: false,
};
const initialErrors = {
  name: "",
  email: "",
  age: "",
  course: "",
  gender:""
};

function StudentFormData(){
  const [formData ,setFormData] =useState(initialFormState);
  const [errors, setErrors] = useState(initialErrors);

  const [ submitFormData ,setSubmitFormData] = useState(() => {
    const saved = localStorage.getItem('students');
    // return saved ? JSON.parse(saved) : [];
     if (!saved) return [];
      try {
          const parsed = JSON.parse(saved);
        // undefined/null/invalid entries ને હટાવો
          return Array.isArray(parsed) ? parsed.filter(s => s && s.studentName) : [];
      } catch {
          return [];
      }
    });
    // submitFormData is not an objetc but now it it an ARRAY છે
  
   // which student is being edit 
  // if id = null => Add mode, if id => Edit mode
  const [editingId, setEditingId] = useState(null);


  const handleChange = (e) => {
    const { name ,value }= e.target;
  
    setFormData((prevFormData) => 
      ({...prevFormData, 
      [name]: value}))

      if (errors[name]) { //errors[name] = errors.email ="something"
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  }
  function validate(){
    const newErrors = { 
      name: "", 
      email: "", 
      age: "", 
      course: "" ,
      gender:''
    };
    let isValid = true;

     if (!formData.studentName.trim()) {
        newErrors.name = "Student name cannot be empty.";
        isValid = false;
      }
      if (!formData.email.trim()) {
        newErrors.email = "Email cannot be empty.";
        isValid = false;
      }
      if (!formData.age.toString().trim()) {
      newErrors.age = "Age cannot be empty.";
      isValid = false;
    }
    if (!formData.course) {
      newErrors.course = "Please select a course.";
      isValid = false;
    }
     if (!formData.gender) {
      newErrors.gender = "Please select a gender.";
      isValid = false;
    }
    setErrors(newErrors);
    return isValid;

  }
   
  function handleSubmit(event){
    event.preventDefault();
    if (!validate()) {
      return;
    }
    
    console.log(formData);
      if (editingId) {
        // EDIT MODE
          setSubmitFormData((prevData) =>
            prevData.map((student) =>
              student.id === editingId
                ? { ...student, ...formData } //arrow function expression body — implicit return
                : student                       
            )
          );
          setEditingId(null);
    }else{
      const newFormData = {
        id: Date.now(),   //form data with id
        ...formData
      };
      setSubmitFormData((prevData)=>[...prevData ,newFormData]);
      setFormData(initialFormState);
  }
}
   // When Click on Edit button  — existing info of student fill in the  form 
function handleEdit(student) { 
   setFormData({
      studentName: student.studentName,
      email: student.email,
      age: student.age,
      course: student.course,
      gender: student.gender,
    });
    setEditingId(student.id);
  }
  //SubmitFormData change then save this datat to localStorage 
  useEffect(() => {
    localStorage.setItem("students", JSON.stringify(submitFormData));
  }, [submitFormData]); // ⬅️ studentFormData dependency 

  function handleCancel() {
    setFormData(initialFormState);
    setErrors(initialErrors);   // old error messages remove
    setEditingId(null);
}
function handleStatus(statusId){
  setSubmitFormData((prevData) =>
    prevData.map((student) =>
      student.id === statusId ? 
      {...student ,status : !student.status} : 
      student
    )
  );
}
  function handleDelete(idToDelete) {
  setSubmitFormData((prevList) =>
    prevList.filter((student) => student.id !== idToDelete)
  );
}
  return (
    <>
    <p>Student Registraion Form</p>
    <div className="form-container">
      <form onSubmit={handleSubmit} className="student-form">
        <div className="field">
          <label className="form-label">Name:</label>
          <input type ="text" name="studentName" value={formData.studentName} onChange={handleChange}/>
        {errors.name && <span className="error">{errors.name}</span>}
        </div>
        <div className="field">
          <label className="form-label">Email:</label>
          <input type ="email" name="email" value={formData.email} onChange={handleChange}/>
        {errors.email && <span className="error">{errors.email}</span>}
        </div>
        

        <div className="field">
          <label className="form-label">Age:</label>
          <input type ="number" name="age" value={formData.age} onChange={handleChange}/>
        {errors.age && <span className="error">{errors.age}</span>}</div>
        

        <div className="field">
          <label className="form-label" >Select Course</label>
          <select name = 'course' 
            value={formData.course} 
            onChange={handleChange}>
            <option value="" disabled>Select Course</option>
            <option value="Javascript">Javascript</option>
            <option value="html">Html</option>
            <option value="react">React</option>
          </select>
          {errors.course && <span className="error">{errors.course}</span>}
        </div>
        

        <div className="field">
        <label className="form-label">Gender</label>
        <div className="radio-group">
          <label className="radio-label">Male</label>
          <input type='radio'
          name ="gender"
          value = "male"
          checked = {formData.gender === 'male'}
          onChange={handleChange}
          />
          {/* true or false */}
        
          <label className="radio-label">Female</label>
          <input type='radio'
            name ="gender"
            value = "female"
            checked = {formData.gender === 'female'}
            onChange={handleChange}
          />
        
          <label className="radio-label">Other</label>
          <input type='radio'
            name ="gender"
            value = "other"
            checked = {formData.gender === 'other'}
            onChange={handleChange}
          />
          </div>
        {errors.gender && <span className="error">{errors.gender}</span>}
      </div>

        {/* <button type="submit" className="submit-btn" style ={{width :'100px'}}>
          Submit
        </button> */}
        <button type="submit" className="submit-btn" 
          style ={{width :'150px'}}>
          {editingId ? "Update Student" : "Add Student"}
        </button>

        {editingId && (
          <button 
            type="button" 
            className="cancel-btn" 
            onClick={handleCancel}
            style={{ marginLeft: '10px', width: '100px' }}
          >
            Cancel
          </button>
        )}
      </form>
    </div>

     {submitFormData.length > 0 && (
      <div style={{marginBottom: '20px'}}>
        <h3 className="result-title">Registered Students</h3>
        <div className="result-box">
          
          {submitFormData.map((student) => (
            <div key={student.id}>
              <p>{student.studentName}</p>
              <p>{student.email}</p>
              <p>{student.age}</p>
              <p>{student.course}</p>
              <p>{student.gender}</p>
            </div>
           ))}
        </div>
      </div>
      )}
    
    <StudentTable 
      students={submitFormData} 
      onDelete= {handleDelete}
      onEdit={handleEdit}
      toggleStatus={handleStatus} />
    </>
  );
}
export default StudentFormData;