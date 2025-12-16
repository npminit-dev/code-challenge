import { describe, it, expect, vi } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Users } from './Users';

// hook useUsers Mock
vi.mock('../hooks/useUsers', () => ({
  useUsers: () => ({
    users: [
      {
        id: 1,
        name: 'Leanne Graham',
        email: 'Sincere@april.biz',
        phone: '1-770-736-8031 x56442',
        website: 'hildegard.org',
        company: { name: 'Romaguera-Crona' }
      },
      {
        id: 7,
        name: 'Kurtis Weissnat',
        email: 'Telly.Hoeger@billy.biz',
        phone: '210.067.6132',
        website: 'elvis.io',
        company: { name: 'Johns Group' }
      },
      {
        id: 9,
        name: 'Glenna Reichert',
        email: 'Chaim_McDermott@dana.io',
        phone: '(775)976-6794 x41206',
        website: 'conrad.com',
        company: { name: 'Yost and Sons' }
      }
    ],
    loading: false,
    error: null
  })
}));

/* Test for User filter functionality */
describe('Users Page - Filter Functionality', () => {
  it('filters users by name when typing in search input', async () => {
    const user = userEvent.setup();
    render(<Users />);

    expect(screen.getByText('Leanne Graham')).toBeInTheDocument();
    expect(screen.getByText('Kurtis Weissnat')).toBeInTheDocument();
    expect(screen.getByText('Glenna Reichert')).toBeInTheDocument();

    const filterInput = screen.getByTestId('filter-input');

    await user.type(filterInput, 'Kurtis');

    await waitFor(() => {
      expect(screen.getByText('Kurtis Weissnat')).toBeInTheDocument();
      expect(screen.queryByText('Leanne Graham')).not.toBeInTheDocument();
      expect(screen.queryByText('Glenna Reichert')).not.toBeInTheDocument();
    });
  });

  it('shows "No users found" message when filter has no matches', async () => {
    const user = userEvent.setup();
    render(<Users />);

    const filterInput = screen.getByTestId('filter-input');

    await user.type(filterInput, 'NonExistentUser');

    await waitFor(() => {
      expect(screen.getByText('No users found')).toBeInTheDocument();
      expect(screen.queryByText('Leanne Graham')).not.toBeInTheDocument();
      expect(screen.queryByText('Kurtis Weissnat')).not.toBeInTheDocument();
    });
  });

  it('filter is case insensitive', async () => {
    const user = userEvent.setup();
    render(<Users />);

    const filterInput = screen.getByTestId('filter-input');

    await user.type(filterInput, 'glenna');

    await waitFor(() => {
      expect(screen.getByText('Glenna Reichert')).toBeInTheDocument();
      expect(screen.queryByText('Leanne Graham')).not.toBeInTheDocument();
    });
  });

  it('shows all users when filter is cleared', async () => {
    const user = userEvent.setup();
    render(<Users />);

    const filterInput = screen.getByTestId('filter-input');

    await user.type(filterInput, 'Kurtis');
    
    await waitFor(() => {
      expect(screen.getByText('Kurtis Weissnat')).toBeInTheDocument();
      expect(screen.queryByText('Leanne Graham')).not.toBeInTheDocument();
    });

    await user.clear(filterInput);

    await waitFor(() => {
      expect(screen.getByText('Leanne Graham')).toBeInTheDocument();
      expect(screen.getByText('Kurtis Weissnat')).toBeInTheDocument();
      expect(screen.getByText('Glenna Reichert')).toBeInTheDocument();
    });
  });
});