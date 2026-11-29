import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { authService } from '../services/authService';
import { useToast } from './ToastContext';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => authService.cachedUser());
  const [loading, setLoading] = useState(Boolean(authService.hasSession()));
  const [authError, setAuthError] = useState('');
  const { addToast } = useToast();

  useEffect(() => {
    let active = true;
    const hydrate = async () => {
      if (!authService.hasSession()) {
        setLoading(false);
        return;
      }
      try {
        const me = await authService.me();
        if (active) setUser(me);
      } catch {
        if (active) setUser(null);
      } finally {
        if (active) setLoading(false);
      }
    };
    hydrate();
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    const onExpired = () => {
      setUser(null);
      addToast({
        type: 'warning',
        title: 'Session expired',
        message: 'Please sign in again to continue.',
      });
    };
    window.addEventListener('arambh:session-expired', onExpired);
    return () => window.removeEventListener('arambh:session-expired', onExpired);
  }, [addToast]);

  const login = useCallback(async (payload) => {
    setAuthError('');
    try {
      const nextUser = await authService.login(payload);
      setUser(nextUser);
      return nextUser;
    } catch (error) {
      setAuthError(error?.response?.data?.message || 'Unable to sign in.');
      throw error;
    }
  }, []);

  const register = useCallback(async (payload) => {
    setAuthError('');
    try {
      const nextUser = await authService.register(payload);
      setUser(nextUser);
      return nextUser;
    } catch (error) {
      setAuthError(error?.response?.data?.message || 'Unable to create your account.');
      throw error;
    }
  }, []);

  const demoLogin = useCallback(async (role = 'VETERAN') => {
    setAuthError('');
    const nextUser = await authService.loadDemo(role);
    setUser(nextUser);
    return nextUser;
  }, []);

  const logout = useCallback(async () => {
    await authService.logout();
    setUser(null);
  }, []);

  const refreshUser = useCallback(async () => {
    if (!authService.hasSession()) return null;
    const me = await authService.me();
    setUser(me);
    return me;
  }, []);

  const value = useMemo(
    () => ({
      user,
      loading,
      authError,
      isAuthenticated: Boolean(user),
      isVeteran: user?.role === 'VETERAN',
      isEmployer: user?.role === 'EMPLOYER',
      isAdmin: user?.role === 'ADMIN',
      login,
      register,
      demoLogin,
      logout,
      refreshUser,
    }),
    [user, loading, authError, login, register, demoLogin, logout, refreshUser]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used inside AuthProvider');
  return ctx;
};
