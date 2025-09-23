import React, { createContext, useEffect, useState } from "react";
import Cookies from "js-cookie";

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(Cookies.get("token") || null);

  useEffect(() => {
    if (token) {
      setUser({ token });
    }
  }, [token]);

  const login = (token, userData) => {
    console.log("Storing token:", token);
    Cookies.set("token", token, { expires: 7 }); // 7 days expiry
    setToken(token);
    setUser(userData);
  };

  const logout = () => {
    Cookies.remove("token");
    setToken(null);
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, token, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};
