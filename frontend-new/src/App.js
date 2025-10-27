import React from 'react';
import UserTable from './components/userTable';
import Pagination from './components/Pagination';
import LoadingSpinner from './components/LoadingSpinner';
import useUsers from './hooks/useUsers';
import './App.css';

function App() {
  const { 
    users, 
    loading, 
    currentPage, 
    totalPages, 
    fetchUsers,
    error 
  } = useUsers();

  const handlePageChange = (page) => {
    fetchUsers(page);
  };

  if (error) {
    return (
      <div className="app-error">
        <h1>Error Loading Users</h1>
        <p>{error}</p>
      </div>
    );
  }

  return (
    <div className="App">
      <header className="app-header">
        <h1>User Directory</h1>
        <p>Browse and manage user information</p>
      </header>
      
      <main className="app-main">
        {loading && <LoadingSpinner />}
        
        {!loading && (
          <>
            <UserTable users={users} />
            
            {totalPages > 1 && (
              <Pagination
                currentPage={currentPage}
                totalPages={totalPages}
                onPageChange={handlePageChange}
              />
            )}
          </>
        )}
      </main>
    </div>
  );
}

export default App;