import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from 'react';
import { authApi } from '../api/auth';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    const stored = localStorage.getItem('user');
    return stored ? JSON.parse(stored) : null;
  });

  const [token, setToken] = useState(
    () => localStorage.getItem('token')
  );

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const verify = async () => {
      const storedToken =
        localStorage.getItem('token');

      if (!storedToken) {
        setLoading(false);
        return;
      }

      try {
        const res = await authApi.getMe();

        setUser(res.data.user);

        localStorage.setItem(
          'user',
          JSON.stringify(res.data.user)
        );
      } catch (err) {
        localStorage.removeItem('token');
        localStorage.removeItem('user');

        setUser(null);
        setToken(null);
      } finally {
        setLoading(false);
      }
    };

    verify();
  }, []);

  const login = useCallback(
    async (email, password) => {
      const res = await authApi.login({
        email,
        password,
      });

      const {
        token: newToken,
        user: newUser,
      } = res.data;

      localStorage.setItem(
        'token',
        newToken
      );

      localStorage.setItem(
        'user',
        JSON.stringify(newUser)
      );

      setToken(newToken);
      setUser(newUser);

      return res.data;
    },
    []
  );

  const register = useCallback(
    async (payload) => {
      const res =
        await authApi.register(payload);

      const {
        token: newToken,
        user: newUser,
      } = res.data;

      localStorage.setItem(
        'token',
        newToken
      );

      localStorage.setItem(
        'user',
        JSON.stringify(newUser)
      );

      setToken(newToken);
      setUser(newUser);

      return res.data;
    },
    []
  );

  const logout = useCallback(() => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');

    setToken(null);
    setUser(null);
  }, []);

  const updateUserFromGamification =
    useCallback((gamification) => {
      if (!gamification) return;

      setUser((prev) => {
        if (!prev) return prev;

        const updated = {
          ...prev,
          xp:
            (prev.xp || 0) +
            (gamification.xpGained || 0),
        };

        localStorage.setItem(
          'user',
          JSON.stringify(updated)
        );

        return updated;
      });
    }, []);

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        loading,

        isAuthenticated:
          !!token && !!user,

        isTeacher:
          user?.role === 'teacher',

        login,
        register,
        logout,
        updateUserFromGamification,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);

  if (!ctx) {
    throw new Error(
      'useAuth must be used within an AuthProvider'
    );
  }

  return ctx;
}