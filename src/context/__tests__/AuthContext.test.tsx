import {act, renderHook, waitFor} from '@testing-library/react';
import type {ReactNode} from 'react';
import {AuthProvider, useAuth} from '../AuthContext';
import axiosInstance from '../../api/axiosInstance';

jest.mock('../../api/axiosInstance');
jest.mock('../../components/ui/toaster', () => ({
  toaster: {error: jest.fn(), success: jest.fn()},
}));
jest.mock('react-i18next', () => ({
  useTranslation: () => ({t: (key: string) => key}),
}));

const mockedAxios = axiosInstance as jest.Mocked<typeof axiosInstance>;

function wrapper({children}: {children: ReactNode}) {
  return <AuthProvider>{children}</AuthProvider>;
}

beforeEach(() => {
  localStorage.clear();
  jest.clearAllMocks();
});

describe('AuthContext', () => {
  it('login stores tokens and fetches user, then logout clears them', async () => {
    mockedAxios.post.mockResolvedValueOnce({
      data: {accessToken: 'at', refreshToken: 'rt'},
    });
    mockedAxios.get.mockResolvedValueOnce({
      data: {id: '1', username: 'jane', createdAt: '2024-01-01'},
    });

    const {result} = renderHook(() => useAuth(), {wrapper});

    await waitFor(() => expect(result.current.isLoading).toBe(false));

    await act(async () => {
      await result.current.login('jane', 'pass');
    });

    expect(localStorage.getItem('accessToken')).toBe('at');
    expect(localStorage.getItem('refreshToken')).toBe('rt');
    expect(result.current.user?.username).toBe('jane');
    expect(result.current.isAuthenticated).toBe(true);

    // Now test logout
    act(() => {
      result.current.logout();
    });

    expect(result.current.isAuthenticated).toBe(false);
    expect(result.current.user).toBeNull();
    expect(localStorage.getItem('accessToken')).toBeNull();
    expect(localStorage.getItem('refreshToken')).toBeNull();
  });

  it('useAuth throws when used outside AuthProvider', () => {
    const consoleSpy = jest.spyOn(console, 'error').mockImplementation(() => {});
    expect(() => {
      renderHook(() => useAuth());
    }).toThrow('useAuth must be used within an AuthProvider');
    consoleSpy.mockRestore();
  });
});
