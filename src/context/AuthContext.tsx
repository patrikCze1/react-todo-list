import {createContext, ReactNode, useContext, useEffect, useState} from 'react';

import axiosInstance from '../api/axiosInstance';
import type {AuthContextType, User} from '../types/auth';
import {useTranslation} from 'react-i18next';
import {toaster} from '../components/ui/toaster';

const AuthContext = createContext<AuthContextType | null>(null);

function clearLocalStorage() {
  localStorage.removeItem('accessToken');
  localStorage.removeItem('refreshToken');
}

let didInit = false;

export function AuthProvider({children}: {children: ReactNode}) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const {t} = useTranslation();

  useEffect(() => {
    if (!didInit) {
      didInit = true;

      if (!localStorage.getItem('accessToken')) {
        // eslint-disable-next-line react-hooks/set-state-in-effect
        setIsLoading(false);
        return;
      }

      axiosInstance
        .get('/api/user/me')
        .then((response) => setUser(response.data))
        .catch(() => {
          clearLocalStorage();
          setUser(null);
        })
        .finally(() => setIsLoading(false));
    }
  }, []);

  const login = async (username: string, password: string) => {
    try {
      const response = await axiosInstance.post('/api/login', {
        username,
        password,
      });
      const {accessToken, refreshToken} = response.data;
      localStorage.setItem('accessToken', accessToken);
      localStorage.setItem('refreshToken', refreshToken);

      const userResponse = await axiosInstance.get('/api/user/me');
      setUser(userResponse.data);
    } catch (error) {
      console.error('Error logging in:', error);
      toaster.error({title: t('toast.error')});
    }
  };

  const register = async (username: string, password: string) => {
    const response = await axiosInstance.post('/api/register', {
      username,
      password,
    });
    const {accessToken, refreshToken} = response.data;
    localStorage.setItem('accessToken', accessToken);
    localStorage.setItem('refreshToken', refreshToken);

    const userResponse = await axiosInstance.get('/api/user/me');
    setUser(userResponse.data);
  };

  const logout = () => {
    clearLocalStorage();
    setUser(null);
  };

  return (
    <AuthContext.Provider
      value={{user, isAuthenticated: user !== null, isLoading, login, register, logout}}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth(): AuthContextType {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
