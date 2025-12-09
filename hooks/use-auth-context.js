// hooks/use-auth-context.js
import { createContext, useContext } from "react";

export const AuthContext = createContext({
  session: null,
  isLoading: true,
  isLoggedIn: false,
  user: null,
});

export const useAuthContext = () => useContext(AuthContext);
