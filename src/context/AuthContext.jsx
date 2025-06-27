import { createContext, useContext, useState, useEffect } from "react";

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const stored = localStorage.getItem("myhealth_user");
    if (stored) setUser(JSON.parse(stored));
  }, []);

  const register = (username, password) => {
    const users = JSON.parse(localStorage.getItem("myhealth_users") || "{}");
    if (users[username]) return false; // user already exists
    users[username] = password;
    localStorage.setItem("myhealth_users", JSON.stringify(users));
    login(username, password);
    return true;
  };

  const login = (username, password) => {
    const users = JSON.parse(localStorage.getItem("myhealth_users") || "{}");
    if (users[username] === password) {
      const newUser = { username };
      setUser(newUser);
      localStorage.setItem("myhealth_user", JSON.stringify(newUser));
      return true;
    }
    return false;
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem("myhealth_user");
  };

  return (
    <AuthContext.Provider value={{ user, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
