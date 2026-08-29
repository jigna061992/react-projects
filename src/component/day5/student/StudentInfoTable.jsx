import React from "react";

export default function StudentTable({ students }) {
  if (students.length === 0) {
    return <p className="empty-msg">No students registered yet.</p>;
  }

  return (
    <table className="student-table">
      <thead>
        <tr>
          <th>Student Name</th>
          <th>Email</th>
          <th>Age</th>
          <th>Course</th>
          <th>Gender</th>
        </tr>
      </thead>
      <tbody>
        {students.map((student) => (
          <tr key={student.id}>
            <td>{student.name}</td>
            <td>{student.email}</td>
            <td>{student.age}</td>
            <td>{student.course}</td>
            <td>{student.gender}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}