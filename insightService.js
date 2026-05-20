import { createContext, useContext, useEffect, useState } from 'react';
import { getMe, login as loginApi, register as registerApi } from '../services/authService';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  const saveSession = (data) => {
    localStorage.setItem('spendwise_token', data.token);
    localStorage.setItem(
      'spendwise_user',
      JSON.stringify({ _id: data._id, name: data.name, email: data.email })
    );
    setUser({ _id: data._id, name: data.name, email: data.email });
  };

  useEffect(() => {
    const init = async () => {
      const token = localStorage.getItem('spendwise_token');
      if (!token) {
        setLoading(false);
        return;
      }
      try {
        const me = await getMe();
        setUser(me);
      } catch {
        localStorage.removeItem('spendwise_token');
        localStorage.removeItem('spendwise_user');
      } finally {
        setLoading(false);
      }
    };
    init();
  }, []);

  const login = async (email, password) => {
    const data = await loginApi({ email, password });
    saveSession(data);
    return data;
  };

  const register = async (name, email, password) => {
    const data = await registerApi({ name, email, password });
    saveSession(data);
    return data;
  };

  const logout = () => {
    localStorage.removeItem('spendwise_token');
    localStorage.removeItem('spendwise_user');
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
