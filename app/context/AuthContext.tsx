"use client"
import { createContext, useContext, useState, ReactNode } from "react";

type User = {
  id: string;
  name: string;
  role: "client" | "agent";
};

type AuthContextType = {
  user: User | null;
  login: (email: string, password: string) => Promise<void>; 
  logout: () => void;
};

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);

  // dentro de AuthProvider
const login = async (email: string, password: string) => {
    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
  
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Error al iniciar sesión");
  
      setUser({ id: data.id, name: data.name, role: data.role });
      localStorage.setItem("token", "fake-jwt-token"); // aquí podrías guardar un JWT
    } catch (err: any) {
      console.error(err.message);
    }
  };
  

  const logout = () => {
    setUser(null);
    localStorage.removeItem("token");
  };

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuth must be used within AuthProvider");
  return context;
};
