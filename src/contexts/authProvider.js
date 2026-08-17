"use client";

import {
  createContext,
  useContext,
  useState,
  useEffect,
  useMemo,
  useCallback,
} from "react";
import Cookies from "js-cookie";

const AuthContext = createContext(null);
const COOKIE_OPTS = { expires: 7, sameSite: "strict", path: "/" };

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // Rehydrate user from cookie on mount
  useEffect(() => {
    const stored = Cookies.get("USER");
    if (stored) {
      try {
        setUser(JSON.parse(stored));
      } catch {
        Cookies.remove("USER", { path: "/" });
      }
    }
    setLoading(false);
  }, []);

  const login = useCallback((response) => {
    const token = response?.token ?? response?.accessToken;
    const userData = response?.data ?? response?.user;

    if (!token || !userData) {
      console.warn(
        "[AuthProvider] login() – missing token or user data.",
        response,
      );
      return;
    }

    Cookies.set("TOKEN", token, COOKIE_OPTS);
    Cookies.set("USER", JSON.stringify(userData), COOKIE_OPTS);
    setUser(userData);
  }, []);

  const updateToken = useCallback((token) => {
    if (token) Cookies.set("TOKEN", token, COOKIE_OPTS);
  }, []);

  const logout = useCallback(() => {
    Cookies.remove("TOKEN", { path: "/" });
    Cookies.remove("USER", { path: "/" });
    setUser(null);
  }, []);

  const getToken = useCallback(() => Cookies.get("TOKEN") ?? null, []);

  const value = useMemo(
    () => ({ user, login, logout, loading, getToken, updateToken }),
    [user, loading, login, logout, getToken, updateToken],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export const useAuth = () => useContext(AuthContext);
