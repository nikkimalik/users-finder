import { useState, useEffect } from 'react';
import mockUsers from '../data/mockUsers';

function Users() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const usersPerPage = 10;

  useEffect(() => {
    fetch('https://jsonplaceholder.typicode.com/users')
      .then(res => res.json())
      .then(data => {
        // Combine API data with mock users
        const combinedUsers = [...data, ...mockUsers];
        setUsers(combinedUsers);
        setLoading(false);
      })
      .catch(err => {
        console.error('Error fetching users:', err);
        // fallback to mock users if API fails
        setUsers(mockUsers);
        setLoading(false);
      });
  }, []);

  useEffect(() => {
    setCurrentPage(1);
  }, [searchTerm]);
  
  const filteredUsers = users.filter(user =>
    user.name.toLowerCase().includes(searchTerm.toLowerCase())
  );


  if (loading) return <p>Loading users...</p>;

// Calculate indexes for slicing users
const indexOfLastUser = currentPage * usersPerPage;
const indexOfFirstUser = indexOfLastUser - usersPerPage;
const currentUsers = filteredUsers.slice(indexOfFirstUser, indexOfLastUser);

const totalPages = Math.ceil(filteredUsers.length / usersPerPage);

  return (
    <div className="container">
      <h1 className="title">Users</h1>
      <input
        type="text"
        placeholder="Search by name..."
        value={searchTerm}
        onChange={e => setSearchTerm(e.target.value)}
        style={{
          padding: '10px',
          marginBottom: '20px',
          width: '100%',
          maxWidth: '400px',
          fontSize: '1rem',
          borderRadius: '6px',
          border: '1px solid #ccc',
        }}
      />
      <table style={{ width: '100%', borderCollapse: 'collapse' }}>
        <thead>
          <tr style={{ borderBottom: '2px solid var(--color-accent)' }}>
            {searchTerm === '' && (
              <th style={{ textAlign: 'left', padding: '8px' }}>ID</th>
            )}
            <th style={{ textAlign: 'left', padding: '8px' }}>Name</th>
            <th style={{ textAlign: 'left', padding: '8px' }}>Email</th>
            <th style={{ textAlign: 'left', padding: '8px' }}>City</th>
          </tr>
        </thead>
        <tbody>
          {currentUsers.length > 0 ? (
  currentUsers.map(user => (
    <tr
      key={user.id}
      className="user-row visible"
      style={{ borderBottom: '1px solid #ccc' }}
    >
      {searchTerm === '' && (
        <td style={{ padding: '8px' }}>{user.id}</td>
      )}
      <td style={{ padding: '8px' }}>{user.name}</td>
      <td style={{ padding: '8px' }}>{user.email}</td>
      <td style={{ padding: '8px' }}>{user.address.city}</td>
    </tr>
  ))
) : (
  <tr>
    <td colSpan={searchTerm === '' ? "4" : "3"} style={{ padding: '8px', textAlign: 'center' }}>
      No users found.
    </td>
  </tr>
)}
</tbody>
</table>

      {/* Pagination buttons for Users */}
      <div style={{ marginTop: '20px', textAlign: 'center' }}>
  <button
    onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
    disabled={currentPage === 1}
    style={{ marginRight: '10px', padding: '8px 16px', cursor: 'pointer' }}
  >
    Previous
  </button>
  <span>Page {currentPage} of {totalPages}</span>
  <button
    onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
    disabled={currentPage === totalPages}
    style={{ marginLeft: '10px', padding: '8px 16px', cursor: 'pointer' }}
  >
    Next
  </button>
</div>

    </div>
  );
}

export default Users;
