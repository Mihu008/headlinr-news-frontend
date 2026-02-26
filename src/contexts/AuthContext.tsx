import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { authService, getApiError } from '../services/api';
import type { AuthResponse, LoginRequest, RegisterRequest } from '../types/api';

interface AuthUser {
  id: number;
  name: string;
  email: string;
  role: string;
}

type AuthContextType = {
  user: AuthUser | null;
  token: string | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (data: LoginRequest) => Promise<void>;
  register: (data: RegisterRequest) => Promise<void>;
  logout: () => void;
  error: string | null;
  clearError: () => void;
};

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const STORAGE_TOKEN = 'auth_token';
const STORAGE_USER = 'auth_user';

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
};

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const persistAuth = useCallback((auth: AuthResponse) => {
    const { token: t, id, name, email, role } = auth;
    setToken(t);
    setUser({ id, name, email, role });
    localStorage.setItem(STORAGE_TOKEN, t);
    localStorage.setItem(STORAGE_USER, JSON.stringify({ id, name, email, role }));
  }, []);

  const clearAuth = useCallback(() => {
    setToken(null);
    setUser(null);
    localStorage.removeItem(STORAGE_TOKEN);
    localStorage.removeItem(STORAGE_USER);
  }, []);

  useEffect(() => {
    const storedToken = localStorage.getItem(STORAGE_TOKEN);
    const storedUser = localStorage.getItem(STORAGE_USER);

    if (!storedToken || !storedUser) {
      setIsLoading(false);
      return;
    }

    authService
      .validateToken()
      .then((res) => {
        if (res.valid) {
          setToken(storedToken);
          setUser(JSON.parse(storedUser));
        } else {
          clearAuth();
        }
      })
      .catch(clearAuth)
      .finally(() => setIsLoading(false));
  }, [clearAuth]);

  const login = async (data: LoginRequest) => {
    setError(null);
    try {
      const auth = await authService.login(data);
      persistAuth(auth);
    } catch (e) {
      setError(getApiError(e));
      throw e;
    }
  };

  const register = async (data: RegisterRequest) => {
    setError(null);
    try {
      const auth = await authService.register(data);
      persistAuth(auth);
    } catch (e) {
      setError(getApiError(e));
      throw e;
    }
  };

  const logout = useCallback(() => {
    clearAuth();
  }, [clearAuth]);

  const clearError = useCallback(() => setError(null), []);

  const value: AuthContextType = {
    user,
    token,
    isAuthenticated: !!token && !!user,
    isLoading,
    login,
    register,
    logout,
    error,
    clearError,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
