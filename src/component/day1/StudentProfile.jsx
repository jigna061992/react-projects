const stuObj = {
    name:'Rahul',
    course : 'Computer',
    EngineeringCollege : 'ABC College',
    skills : ['Html','Javascript' ,'React']
};

function StudentProfile() {
  return (
    <>
     <h2>
      This is Student Profile
    </h2>
    <p>Name : {stuObj.name}</p>
    <p>Course : {stuObj.course}</p>
    <p>Course : {stuObj.EngineeringCollege}</p>
    <p>Course : {stuObj.skills.join(' , ')}</p>
    </>
   

  );
}

export default StudentProfile