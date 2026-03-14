import {render, screen} from '@testing-library/react';
import {MemoryRouter, Route, Routes} from 'react-router-dom';
import {ProtectedRoute} from '../ProtectedRoute';

const mockUseAuth = jest.fn();

jest.mock('../../../context/AuthContext', () => ({
  useAuth: () => mockUseAuth(),
}));
jest.mock('react-i18next', () => ({
  useTranslation: () => ({t: (key: string) => key}),
}));

function renderWithRouter() {
  return render(
    <MemoryRouter initialEntries={['/']}>
      <Routes>
        <Route element={<ProtectedRoute />}>
          <Route path="/" element={<div>Dashboard</div>} />
        </Route>
        <Route path="/login" element={<div>Login Page</div>} />
      </Routes>
    </MemoryRouter>
  );
}

describe('ProtectedRoute', () => {
  it('shows loading skeleton while auth is loading', () => {
    mockUseAuth.mockReturnValue({isAuthenticated: false, isLoading: true});
    renderWithRouter();
    expect(screen.getAllByTestId('skeleton').length).toBeGreaterThan(0);
  });

  it('redirects to /login when not authenticated', () => {
    mockUseAuth.mockReturnValue({isAuthenticated: false, isLoading: false});
    renderWithRouter();
    expect(screen.getByText('Login Page')).toBeInTheDocument();
  });

  it('renders child route when authenticated', () => {
    mockUseAuth.mockReturnValue({isAuthenticated: true, isLoading: false});
    renderWithRouter();
    expect(screen.getByText('Dashboard')).toBeInTheDocument();
  });
});
