import React, { useState } from "react";
import StudentInfoTable from "./StudentInfoTable";
import './studentRegistrationForm.css'
import StudentRegistrationForm from "./StudentRegistrationForm";

export default function Student() {
  // students array atle j "shared state" - form ma submit thay etle
  // ae ahi update thay ane table ne pan mali jay
  const [students, setStudents] = useState(() =>{
    const studentData= localStorage.getItem('students');
      return studentData ? JSON.parse(studentData) : [];
  });


  const handleAddStudent = (newStudent) => {
    const updatedStudents = [...students, newStudent];
 
    // state ne update karo
    setStudents(updatedStudents);
 
    // ane e j updated array ne localStorage ma pan save kari do -
    // useEffect vagar j, direct ahi j
    localStorage.setItem('students', JSON.stringify(updatedStudents));
  };
  return (
    <div className="student-container">
      <StudentRegistrationForm onAddStudent={handleAddStudent} />
      <h2>Registered Students</h2>
      <StudentInfoTable students={students} />
    </div>
  );
}