import { useState, useEffect } from 'react';

const useUsers = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [error, setError] = useState(null);

  const fetchUsers = async (page = 1) => {
    setLoading(true);
    setError(null);
    
    try {
      // Updated API endpoint - using JSONPlaceholder as backup
      let apiUrl = `https://reqres.in/api/users?page=${page}`;
      
      const response = await fetch(apiUrl, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
        },
      });
      
      if (!response.ok) {
        // If ReqRes fails, fall back to JSONPlaceholder
        console.warn('ReqRes API failed, falling back to JSONPlaceholder');
        const backupResponse = await fetch('https://jsonplaceholder.typicode.com/users');
        if (!backupResponse.ok) {
          throw new Error(`Failed to fetch users: ${backupResponse.status}`);
        }
        const backupData = await backupResponse.json();
        
        // Transform JSONPlaceholder data to match our expected format
        const transformedUsers = backupData.map(user => ({
          id: user.id,
          email: user.email,
          first_name: user.name.split(' ')[0],
          last_name: user.name.split(' ').slice(1).join(' '),
          avatar: `https://i.pravatar.cc/150?img=${user.id}`
        }));
        
        setUsers(transformedUsers);
        setTotalPages(1);
        setCurrentPage(1);
      } else {
        const data = await response.json();
        setUsers(data.data || []);
        setTotalPages(data.total_pages || 1);
        setCurrentPage(page);
      }
    } catch (err) {
      setError(err.message);
      console.error('Error fetching users:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  return {
    users,
    loading,
    currentPage,
    totalPages,
    error,
    fetchUsers
  };
};

export default useUsers;