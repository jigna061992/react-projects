

function UserDetails({user}){
  console.log(user);
  console.log(user);
  if (!user) 
    return <p className="loading-text">Select a user to view details.</p>;
    return(
      <>
      <div className="user-details">
        <h2>User Details</h2>
          <p><strong>Name:</strong> {user.name}</p>
          <p><strong>Email:</strong> {user.email}</p>
          <p><strong>Phone:</strong> {user.phone}</p>
          <p><strong>Website:</strong> {user.website}</p>
          <p><strong>Company:</strong> {user.company.name}</p>
          <p>
            <strong>Address:</strong> {user.address.street}, {user.address.suite},{" "}
              {user.address.city} - {user.address.zipcode}
          </p>
      </div>
      </>
  )
}
export default UserDetails;