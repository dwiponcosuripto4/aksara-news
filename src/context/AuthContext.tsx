import React, { createContext, useContext, useState } from 'react';
import { User } from '../types';

interface AuthState {
  user: User | null;
  login: (username: string) => void;
  logout: () => void;
}

const AuthContext = createContext<AuthState | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(() => {
    const saved = localStorage.getItem('aksara_user');
    return saved ? JSON.parse(saved) : null;
  });

  const login = (username: string) => {
    const newUser: User = { id: 'admin-1', username, role: 'admin' };
    setUser(newUser);
    localStorage.setItem('aksara_user', JSON.stringify(newUser));
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('aksara_user');
  };

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within AuthProvider');
  return context;
};
