import {render, screen} from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import {MemoryRouter} from 'react-router-dom';
import {AuthLayout} from '../AuthLayout';

const mockLogin = jest.fn();
const mockRegister = jest.fn();
const mockNavigate = jest.fn();

jest.mock('../../../context/AuthContext', () => ({
  useAuth: () => ({
    login: mockLogin,
    register: mockRegister,
  }),
}));
jest.mock('react-router-dom', () => ({
  ...jest.requireActual('react-router-dom'),
  useNavigate: () => mockNavigate,
}));
jest.mock('react-i18next', () => ({
  useTranslation: () => ({t: (key: string) => key}),
}));
jest.mock('../../the/Logo', () => () => <div>Logo</div>);

const defaultProps = {
  mode: 'login' as const,
  heading: 'Welcome',
  description: 'Please log in',
  submitLabel: 'Log in',
  footerText: 'No account?',
  footerLinkLabel: 'Sign up',
  footerLinkTo: '/registration',
  errorGenericKey: 'auth.error.generic',
};

function renderAuthLayout(props = {}) {
  return render(
    <MemoryRouter>
      <AuthLayout {...defaultProps} {...props} />
    </MemoryRouter>
  );
}

describe('AuthLayout', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('renders heading and description', () => {
    renderAuthLayout();
    expect(screen.getByText('Welcome')).toBeInTheDocument();
    expect(screen.getByText('Please log in')).toBeInTheDocument();
  });

  it('submit button is disabled when fields are empty', () => {
    renderAuthLayout();
    const button = screen.getByRole('button', {name: /log in/i});
    expect(button).toBeDisabled();
  });

  it('enables submit button when both fields are filled', async () => {
    renderAuthLayout();
    const user = userEvent.setup();

    const usernameInput = screen.getAllByRole('textbox')[0];
    const passInput = document.querySelector('input[type="password"]')!;

    await user.type(usernameInput, 'testuser');
    await user.type(passInput!, 'password123');

    const button = screen.getByRole('button', {name: /log in/i});
    expect(button).not.toBeDisabled();
  });

  it('calls login on submit in login mode', async () => {
    mockLogin.mockResolvedValueOnce(undefined);
    renderAuthLayout();
    const user = userEvent.setup();

    const usernameInput = screen.getAllByRole('textbox')[0];
    const passInput = document.querySelector('input[type="password"]')!;

    await user.type(usernameInput, 'testuser');
    await user.type(passInput, 'pass123');
    await user.click(screen.getByRole('button', {name: /log in/i}));

    expect(mockLogin).toHaveBeenCalledWith('testuser', 'pass123');
  });

  it('calls register on submit in register mode', async () => {
    mockRegister.mockResolvedValueOnce(undefined);
    renderAuthLayout({mode: 'register', submitLabel: 'Sign up'});
    const user = userEvent.setup();

    const usernameInput = screen.getAllByRole('textbox')[0];
    const passInput = document.querySelector('input[type="password"]')!;

    await user.type(usernameInput, 'newuser');
    await user.type(passInput, 'pass123');
    await user.click(screen.getByRole('button', {name: /sign up/i}));

    expect(mockRegister).toHaveBeenCalledWith('newuser', 'pass123');
  });

  it('navigates to / after successful login', async () => {
    mockLogin.mockResolvedValueOnce(undefined);
    renderAuthLayout();
    const user = userEvent.setup();

    const usernameInput = screen.getAllByRole('textbox')[0];
    const passInput = document.querySelector('input[type="password"]')!;

    await user.type(usernameInput, 'testuser');
    await user.type(passInput, 'pass123');
    await user.click(screen.getByRole('button', {name: /log in/i}));

    expect(mockNavigate).toHaveBeenCalledWith('/');
  });

  it('shows error message on login failure', async () => {
    mockLogin.mockRejectedValueOnce({response: {data: {error: 'Invalid credentials'}}});
    renderAuthLayout();
    const user = userEvent.setup();

    const usernameInput = screen.getAllByRole('textbox')[0];
    const passInput = document.querySelector('input[type="password"]')!;

    await user.type(usernameInput, 'testuser');
    await user.type(passInput, 'wrong');
    await user.click(screen.getByRole('button', {name: /log in/i}));

    expect(await screen.findByText('Invalid credentials')).toBeInTheDocument();
  });

  it('toggles password visibility', async () => {
    renderAuthLayout();
    const user = userEvent.setup();

    const passInput = document.querySelector('input[type="password"]') as HTMLInputElement;
    expect(passInput.type).toBe('password');

    const toggleBtn = screen.getByRole('button', {name: /auth.password.show/i});
    await user.click(toggleBtn);

    expect(passInput.type).toBe('text');
  });

  it('renders footer link', () => {
    renderAuthLayout();
    const link = screen.getByText('Sign up');
    expect(link).toBeInTheDocument();
    expect(link.closest('a')).toHaveAttribute('href', '/registration');
  });
});
