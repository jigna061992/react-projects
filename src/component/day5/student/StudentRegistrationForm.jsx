import React, { useState } from "react";
import './StudentRegistrationForm.css'

const initialForm = {
  name: "",
  email: "",
  age: "",
  course: "",
  gender: "Male",
};

const initialErrors = {
  name: "",
  email: "",
  age: "",
  course: "",
};

export default function StudentRegistrationForm({ onAddStudent }) {
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState(initialErrors);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));

    // field ma valid value type thata j tena error ne clear karo
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  const validate = () => {
    const newErrors = { name: "", email: "", age: "", course: "" };
    let isValid = true;

    if (!form.name.trim()) {
      newErrors.name = "Student name cannot be empty.";
      isValid = false;
    }
    if (!form.email.trim()) {
      newErrors.email = "Email cannot be empty.";
      isValid = false;
    }
    if (!form.age.toString().trim()) {
      newErrors.age = "Age cannot be empty.";
      isValid = false;
    }
    if (!form.course) {
      newErrors.course = "Please select a course.";
      isValid = false;
    }

    setErrors(newErrors);
    return isValid;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!validate()) {
      return;
    }

    const newStudent = { id: Date.now(), ...form };
    onAddStudent(newStudent);  //parent function che 

    // successful submission pachi form clear karo
    setForm(initialForm);
    setErrors(initialErrors);
  };

  return (
    <form onSubmit={handleSubmit} className="student-form">
      <h2>Student Registration Form</h2>

      <div className="field">
        <label htmlFor="name">Student Name</label>
        <input
          id="name"
          type="text"
          name="name"
          value={form.name}
          onChange={handleChange}
        />
        {errors.name && <span className="error">{errors.name}</span>}
      </div>

      <div className="field">
        <label htmlFor="email">Email</label>
        <input
          id="email"
          type="email"
          name="email"
          value={form.email}
          onChange={handleChange}
        />
        {errors.email && <span className="error">{errors.email}</span>}
      </div>

      <div className="field">
        <label htmlFor="age">Age</label>
        <input
          id="age"
          type="number"
          name="age"
          value={form.age}
          onChange={handleChange}
        />
        {errors.age && <span className="error">{errors.age}</span>}
      </div>

      <div className="field">
        <label htmlFor="course">Course</label>
        <select
          id="course"
          name="course"
          value={form.course}
          onChange={handleChange}
        >
          <option value="">-- Select Course --</option>
          <option value="Computer Science">Computer Science</option>
          <option value="Information Technology">Information Technology</option>
          <option value="Mechanical Engineering">Mechanical Engineering</option>
          <option value="Civil Engineering">Civil Engineering</option>
          <option value="Business Administration">Business Administration</option>
        </select>
        {errors.course && <span className="error">{errors.course}</span>}
      </div>

      <div className="field">
        <label htmlFor="gender">Gender</label>
        <select
          id="gender"
          name="gender"
          value={form.gender}
          onChange={handleChange}
        >
          <option value="Male">Male</option>
          <option value="Female">Female</option>
          <option value="Other">Other</option>
        </select>
      </div>

      <button type="submit">Submit</button>
    </form>
  );
}