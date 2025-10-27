import React, { useState, useMemo } from 'react';
import './userTable.css';

const UserTable = ({ users }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [sortConfig, setSortConfig] = useState({ key: null, direction: 'asc' });
  const [domainFilter, setDomainFilter] = useState('');

  const filteredAndSortedUsers = useMemo(() => {
    let filtered = users.filter(user => {
      const searchLower = searchTerm.toLowerCase();
      const matchesSearch = 
        user.first_name.toLowerCase().includes(searchLower) ||
        user.last_name.toLowerCase().includes(searchLower) ||
        user.email.toLowerCase().includes(searchLower);
      
      const matchesDomain = !domainFilter || user.email.includes(domainFilter);
      
      return matchesSearch && matchesDomain;
    });

    if (sortConfig.key) {
      filtered.sort((a, b) => {
        const aValue = a[sortConfig.key];
        const bValue = b[sortConfig.key];
        
        if (aValue < bValue) {
          return sortConfig.direction === 'asc' ? -1 : 1;
        }
        if (aValue > bValue) {
          return sortConfig.direction === 'asc' ? 1 : -1;
        }
        return 0;
      });
    }

    return filtered;
  }, [users, searchTerm, sortConfig, domainFilter]);

  const handleSort = (key) => {
    setSortConfig(prevConfig => ({
      key,
      direction: prevConfig.key === key && prevConfig.direction === 'asc' ? 'desc' : 'asc'
    }));
  };

  const getSortIndicator = (key) => {
    if (sortConfig.key !== key) return '↕️';
    return sortConfig.direction === 'asc' ? '↑' : '↓';
  };

  return (
    <div className="user-directory">
      <div className="controls">
        <div className="search-container">
          <input
            type="text"
            placeholder="Search by name or email..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="search-input"
          />
        </div>
        
        <div className="filter-container">
          <select
            value={domainFilter}
            onChange={(e) => setDomainFilter(e.target.value)}
            className="domain-filter"
          >
            <option value="">All Domains</option>
            <option value="@reqres.in">@reqres.in</option>
            <option value="@example.com">@example.com</option>
          </select>
        </div>
        
        <div className="results-count">
          Showing {filteredAndSortedUsers.length} of {users.length} users
        </div>
      </div>

      <div className="table-container">
        <table className="user-table">
          <thead>
            <tr>
              <th 
                onClick={() => handleSort('id')}
                className="sortable"
              >
                ID {getSortIndicator('id')}
              </th>
              <th 
                onClick={() => handleSort('first_name')}
                className="sortable"
              >
                First Name {getSortIndicator('first_name')}
              </th>
              <th 
                onClick={() => handleSort('last_name')}
                className="sortable"
              >
                Last Name {getSortIndicator('last_name')}
              </th>
              <th 
                onClick={() => handleSort('email')}
                className="sortable"
              >
                Email {getSortIndicator('email')}
              </th>
              <th>Avatar</th>
            </tr>
          </thead>
          <tbody>
            {filteredAndSortedUsers.map(user => (
              <tr key={user.id} className="user-row">
                <td className="user-id">{user.id}</td>
                <td className="user-first-name">{user.first_name}</td>
                <td className="user-last-name">{user.last_name}</td>
                <td className="user-email">{user.email}</td>
                <td className="user-avatar">
                  <img 
                    src={user.avatar} 
                    alt={`${user.first_name} ${user.last_name}`} 
                    className="avatar" 
                  />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        
        {filteredAndSortedUsers.length === 0 && (
          <div className="no-results">
            <p>No users found matching your criteria</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default UserTable;