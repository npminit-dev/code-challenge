import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { UserCard } from './UserCard';

/* Tests for check full and compact layouts */
describe('UserCard - Layout functionality', () => {
  it('renders user information correctly', () => {
    render(
      <UserCard
        name="Kurtis Weissnat"
        role="Romaguera-Crona"
        status="inactive"
        avatarUrl={''}
      />
    );

    expect(screen.getByText('Kurtis Weissnat')).toBeInTheDocument();
    expect(screen.getByText('Romaguera-Crona')).toBeInTheDocument();
    expect(screen.getByText('inactive')).toBeInTheDocument();
  });

  it('renders compact layout without status', () => {
    render(
      <UserCard
        name="Kurtis Weissnat"
        role="Romaguera-Crona"
        status="inactive"
        avatarUrl="https://via.placeholder.com/150"
        layout="compact"
      />
    );

    expect(screen.getByText('Kurtis Weissnat')).toBeInTheDocument();
    expect(screen.queryByText('inactive')).not.toBeInTheDocument();
  });
});