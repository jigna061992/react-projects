import { useState, useEffect } from "react";
import UserDetails from "./UserDetails";
import './userData.css'

function UserData() {
  const [users, setUsers] = useState([]);
  const [selectedUser ,setSelectedUser] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null); 

  async function fetchUsers() {
    setIsLoading(true);
     setError(null); 
    try {
      const response = await fetch("https://jsonplaceholder.typicode.com/users");
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      const data = await response.json();
      setUsers(data);
    } catch (err) {
      setError(err.message);  
    } finally {
      setIsLoading(false);
    }
  }

  function loadUserData() {
    fetchUsers();
  }
  function ViewUserDetail(user){
    console.log(user.id);
    setSelectedUser(user);
    
  }

  useEffect(() => {
    fetchUsers();
  }, []);

  return (
    <>
    <div className="user-data">
      <h2>User Data</h2>
      {isLoading && <p className="loading-text">Loading...</p>}
      {error && <p className="error-text">Error: {error}</p>}
      {!isLoading && !error && users.length > 0 && (
        <table className="user-table" border="1" cellPadding="8" style={{ marginTop: '20px', borderCollapse: 'collapse' }}>
          <thead>
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Email</th>
              <th>Phone</th>
              <th>Company</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {users.map((user) => (
              <tr key={user.id}>
                <td>{user.id}</td>
                <td>{user.name}</td>
                <td>{user.email}</td>
                <td>{user.phone}</td>
                <td>{user.company.name}</td>
                <td>
                  <button className="view-btn" onClick={() => ViewUserDetail(user)}>
                    View
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
       )}

       <UserDetails user = {selectedUser}/>
      {!isLoading && users.length === 0 && <p>No data loaded yet.</p>}
    </div>
    </>
  );
}

export default UserData;