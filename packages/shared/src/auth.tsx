import React, { createContext, useContext, useState, useEffect } from "react";

// User interface for authentication state
export interface User {
  id: string;
  email: string;
  name: string;
  profilePicture?: string;
}

// Auth state interface with extended functionality
type AuthState = {
  token: string | null;
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (email: string, password: string) => Promise<void>;
  register: (name: string, email: string, password: string) => Promise<void>;
  logout: () => void;
  setToken: (t: string | null) => void;
};

const AuthCtx = createContext<AuthState | null>(null);

let tokenMem: string | null = localStorage.getItem("auth_token");
let userMem: User | null = localStorage.getItem("auth_user") 
  ? JSON.parse(localStorage.getItem("auth_user")!) 
  : null;

export function AuthProvider({ children }: React.PropsWithChildren) {
  const [token, setTokenState] = useState<string | null>(tokenMem);
  const [user, setUserState] = useState<User | null>(userMem);
  const [isLoading, setIsLoading] = useState(false);

  const setToken = (t: string | null) => {
    tokenMem = t;
    setTokenState(t);
    if (t) {
      localStorage.setItem("auth_token", t);
    } else {
      localStorage.removeItem("auth_token");
    }
  };

  const setUser = (u: User | null) => {
    userMem = u;
    setUserState(u);
    if (u) {
      localStorage.setItem("auth_user", JSON.stringify(u));
    } else {
      localStorage.removeItem("auth_user");
    }
  };

  // Mock login function - replace with actual API call
  const login = async (email: string, password: string) => {
    setIsLoading(true);
    try {
      // Simulate API call delay
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Mock successful login
      const mockToken = "mock-jwt-token-" + Date.now();
      const mockUser: User = {
        id: "1",
        email,
        name: email.split("@")[0], // Use email prefix as name
        profilePicture: `https://ui-avatars.com/api/?name=${email}&background=random`
      };

      setToken(mockToken);
      setUser(mockUser);
    } catch (error) {
      throw new Error("Login failed");
    } finally {
      setIsLoading(false);
    }
  };

  // Mock register function - replace with actual API call
  const register = async (name: string, email: string, password: string) => {
    setIsLoading(true);
    try {
      // Simulate API call delay
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Mock successful registration
      const mockToken = "mock-jwt-token-" + Date.now();
      const mockUser: User = {
        id: "1",
        email,
        name,
        profilePicture: `https://ui-avatars.com/api/?name=${name}&background=random`
      };

      setToken(mockToken);
      setUser(mockUser);
    } catch (error) {
      throw new Error("Registration failed");
    } finally {
      setIsLoading(false);
    }
  };

  const logout = () => {
    setToken(null);
    setUser(null);
  };

  const value: AuthState = {
    token,
    user,
    isAuthenticated: !!token && !!user,
    isLoading,
    login,
    register,
    logout,
    setToken,
  };

  return <AuthCtx.Provider value={value}>{children}</AuthCtx.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthCtx);
  if (!ctx) throw new Error("useAuth must be used inside <AuthProvider>");
  return ctx;
}

export function getAccessToken() {
  return tokenMem;
}
