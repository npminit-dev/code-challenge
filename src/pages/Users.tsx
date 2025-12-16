import { useState } from 'react';
import { UserCard } from '../components/UserCard';
import { useUsers } from '../hooks/useUsers';

export const Users = () => {
  const { users, loading, error } = useUsers();
  const [filter, setFilter] = useState('');

  const filteredUsers = users.filter(user =>
    user.name.toLowerCase().includes(filter.toLowerCase())
  );

  if (loading) return <div className="loading">Loading users...</div>;
  if (error) return <div className="error">Error: {error}</div>;

  return (
    <div className="users-page">
      <header className="users-header">
        <h1>Users Directory</h1>
        <input
          type="text"
          placeholder="Filter by name..."
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
          className="users-filter"
          data-testid="filter-input"
        />
      </header>

      <div className="users-grid">
        {filteredUsers.map(user => (
          <UserCard
            key={user.id}
            name={user.name}
            role={user.company.name}
            status={user.id % 2 === 0 ? 'active' : 'inactive'}
            avatarUrl={`https://i.pravatar.cc/150?u=${user.id}`}
            layout="full"
          />
        ))}
      </div>

      {filteredUsers.length === 0 && (
        <p className="no-results">No users found</p>
      )}
    </div>
  );
};