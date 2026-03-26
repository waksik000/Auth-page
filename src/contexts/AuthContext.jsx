import React, { createContext, useState} from 'react';

const AuthContext = createContext({
    user: null,
    isAuthenticated : false,
    login : () => {},
    logout : () => {},
});

export { AuthContext };

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(()=>JSON.parse(localStorage.getItem('user') || null));
  
  const [isAuthenticated, setIsAuthenticated] = useState(() => Boolean(localStorage.getItem('user')));

  const login = (userData) => {
    setUser(userData);
    setIsAuthenticated(true);
    localStorage.setItem('user', JSON.stringify(userData));

  }; // асинхронные

  const logout = () => {
    setUser(null);
    setIsAuthenticated(false);
    localStorage.removeItem('user');

    // запрос на бэк
  };

  const value = {
      user,
      isAuthenticated,
      login,
      logout
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

