import { useState, useEffect } from "react";

function UserData() {
  const [users, setUsers] = useState([]);
  const [isLoading, setIsLoading] = useState(false);

  async function fetchUsers() {
    setIsLoading(true);
    try {
      const response = await fetch("https://jsonplaceholder.typicode.com/users");
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      const data = await response.json();
      setUsers(data);
    } finally {
      setIsLoading(false);
    }
  }

  function loadUserData() {
    fetchUsers();
  }

  useEffect(() => {
    fetchUsers();
  }, []);

  return (
    <>
      <p>User Data</p>
      

      {isLoading && <p>Loading users...</p>}

      {!isLoading && users.length > 0 && (
        <table border="1" cellPadding="8" style={{ marginTop: '20px', borderCollapse: 'collapse' }}>
          <thead>
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Email</th>
              <th>Phone</th>
              <th>Company</th>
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
              </tr>
            ))}
          </tbody>
        </table>
      )}

      {!isLoading && users.length === 0 && <p>No data loaded yet.</p>}
    </>
  );
}

export default UserData;