import { useEffect, useState } from 'react';
import { apiUrl } from '../../Utils/Config.js';
import './users.css';

const AdminUserTable = () => {
  const [users, setUsers] = useState([]);
  const [error, setError] = useState(null);

  // Fetch all users
  useEffect(() => {
    const fetchData = async () => {
      try {
        const usersResponse = await fetch(`${apiUrl}/api/users`);

        if (!usersResponse.ok) {
          throw new Error(`HTTP error! Status: ${usersResponse.status}`);
        }

        const usersData = await usersResponse.json();
        setUsers(usersData);
      } catch (err) {
        setError(err.message);
      }
    };

    fetchData();
  }, []);

  // Delete user function
  const handleDelete = async (userId) => {
    const confirmDelete = window.confirm("Are you sure you want to delete this user?");
    if (!confirmDelete) return;

    try {
      const response = await fetch(`${apiUrl}/api/users/${userId}`, {
        method: "DELETE",
        headers: {
          "Content-Type": "application/json"
        }
      });

      if (!response.ok) {
        throw new Error(`HTTP error! Status: ${response.status}`);
      }

      // Remove user from the state
      setUsers(users.filter(user => user.id !== userId));
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className="admin-table-container">
      <h2>All Customers</h2>
      {error && <p className="error-message">{error}</p>}
      <table className="admin-user-table">
        <thead>
          <tr>
            <th>Username</th>
            <th>Email</th>
            <th>Phone Number</th>
            <th>Role</th>
            <th>Action</th> {/* New column for delete action */}
          </tr>
        </thead>
        <tbody>
          {users.length > 0 ? (
            users.map((user) => (
              <tr key={user.id}>
                <td>{user.username}</td>
                <td>{user.email}</td>
                <td>{user.phoneNumber}</td>
                <td>{user.role}</td>
                <td>
                  <button className="delete-button" onClick={() => handleDelete(user.id)}>
                  Cancel
                  </button>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan={5}>No users found</td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};

export default AdminUserTable;
