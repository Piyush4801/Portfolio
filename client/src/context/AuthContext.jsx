import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { authApi, setMemoryAuthToken } from '../services/api';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [admin, setAdmin] = useState(null);
  const [checkingAuth, setCheckingAuth] = useState(true);

  const checkSession = useCallback(async () => {
    setCheckingAuth(true);
    try {
      const user = await authApi.me();
      setAdmin(user);
    } catch {
      setAdmin(null);
      setMemoryAuthToken(null);
    } finally {
      setCheckingAuth(false);
    }
  }, []);

  useEffect(() => {
    checkSession();
  }, [checkSession]);

  const login = useCallback(async (email, password) => {
    const res = await authApi.login({ email, password });
    if (res.token) {
      setMemoryAuthToken(res.token);
    }
    setAdmin(res.data);
    return res.data;
  }, []);

  const logout = useCallback(async () => {
    try {
      await authApi.logout();
    } finally {
      setMemoryAuthToken(null);
      setAdmin(null);
    }
  }, []);

  const value = useMemo(
    () => ({
      admin,
      isAuthenticated: Boolean(admin),
      checkingAuth,
      login,
      logout,
      checkSession,
    }),
    [admin, checkingAuth, login, logout, checkSession]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return ctx;
};
