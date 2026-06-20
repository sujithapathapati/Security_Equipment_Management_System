import { createContext, useContext, useMemo, useState } from 'react';
import api from '../api/client';

const AuthContext = createContext(null);

const demoUsers = {
  'admin@hpcl-sems.local': {
    email: 'admin@hpcl-sems.local',
    fullName: 'SEMS Administrator',
    role: 'ADMIN',
    token: 'demo-admin-token',
    password: 'Admin@123'
  },
  'officer@hpcl-sems.local': {
    email: 'officer@hpcl-sems.local',
    fullName: 'R. Prakash',
    role: 'SECURITY_OFFICER',
    token: 'demo-officer-token',
    password: 'Officer@123'
  },
  'store@hpcl-sems.local': {
    email: 'store@hpcl-sems.local',
    fullName: 'A. Rao',
    role: 'STORE_MANAGER',
    token: 'demo-store-token',
    password: 'Store@123'
  }
};

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    const stored = localStorage.getItem('sems_user');
    return stored ? JSON.parse(stored) : null;
  });
  const [authError, setAuthError] = useState('');

  const login = async ({ email, password }) => {
    setAuthError('');
    try {
      const { data } = await api.post('/auth/login', { email, password });
      const nextUser = {
        email: data.email,
        fullName: data.fullName,
        role: data.roles?.[0] || 'SECURITY_OFFICER',
        token: data.token
      };
      localStorage.setItem('sems_token', data.token);
      localStorage.setItem('sems_user', JSON.stringify(nextUser));
      setUser(nextUser);
      return nextUser;
    } catch (error) {
      const demo = demoUsers[email];
      if (demo && password === demo.password) {
        const { password: _password, ...safeDemo } = demo;
        localStorage.setItem('sems_token', safeDemo.token);
        localStorage.setItem('sems_user', JSON.stringify(safeDemo));
        setUser(safeDemo);
        return safeDemo;
      }
      setAuthError(error.response?.data?.message || 'Invalid credentials');
      throw error;
    }
  };

  const logout = () => {
    localStorage.removeItem('sems_token');
    localStorage.removeItem('sems_user');
    setUser(null);
  };

  const value = useMemo(() => ({ user, login, logout, authError }), [user, authError]);
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used inside AuthProvider');
  }
  return context;
}
