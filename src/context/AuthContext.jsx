
import { createContext, useState } from "react";

export const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("travelUser")) || null;
    } catch {
      return null;
    }
  });

  function login(email, password) {
    if (!email || !password) return false;

    const account = {
      name: email.split("@")[0],
      email,
      role: email.startsWith("admin") ? "admin" : "user"
    };

    localStorage.setItem("travelUser", JSON.stringify(account));
    setUser(account);
    return true;
  }

  function logout() {
    localStorage.removeItem("travelUser");
    setUser(null);
  }

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}
