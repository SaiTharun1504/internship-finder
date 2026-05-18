import React, { createContext, useState, useEffect } from 'react';
import { getItem, setItem, removeItem } from '../utils/localStorage';
import { authAPI } from '../services/api';

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(() => getItem('auth_token', null));
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // In a real app, you'd validate the token with an API call here.
    // We'll just assume it's valid if it exists for this mock.
    if (token) {
      setUser(getItem('auth_user', null));
    }
    setLoading(false);
  }, [token]);

  const login = async (email, password) => {
    const data = await authAPI.login(email, password);
    setToken(data.token);
    setUser(data.user);
    setItem('auth_token', data.token);
    setItem('auth_user', data.user);
  };

  const signup = async (name, email, password) => {
    const data = await authAPI.signup(name, email, password);
    setToken(data.token);
    setUser(data.user);
    setItem('auth_token', data.token);
    setItem('auth_user', data.user);
  };

  const logout = () => {
    setToken(null);
    setUser(null);
    removeItem('auth_token');
    removeItem('auth_user');
  };

  return (
    <AuthContext.Provider value={{ user, token, loading, login, signup, logout }}>
      {children}
    </AuthContext.Provider>
  );
};
