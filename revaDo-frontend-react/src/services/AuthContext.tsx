/* eslint-disable react-refresh/only-export-components */
import { jwtDecode } from "jwt-decode";
import { createContext, useState } from "react";

type TokenPayload = {
  sub: string;
  role: string;
};

type AuthContextType = {
  isLoggedIn: boolean;
  currentUser: string | null;
  role: string | null;
};

export const AuthContext = createContext<AuthContextType | null>(null);

export function AuthProvider({ children }: { children: React.ReactNode }) {

  const [token] = useState(localStorage.getItem("accessToken"));

  let currentUser: string | null = null;
  let role: string | null = null;

  if (token) {
    const decoded = jwtDecode<TokenPayload>(token);

    currentUser = decoded.sub;
    role = decoded.role;
  }

  const isLoggedIn = !!token;

  return (
    <AuthContext.Provider value={{ isLoggedIn, currentUser, role }}>
      {children}
    </AuthContext.Provider>
  );
}