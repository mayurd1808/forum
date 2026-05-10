import { createContext, useContext, useEffect, useMemo, useState } from "react";
import toast from "react-hot-toast";
import { api } from "../api/client.js";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    const stored = localStorage.getItem("forum_user");
    return stored ? JSON.parse(stored) : null;
  });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem("forum_token");
    if (!token) return;
    api.get("/auth/me")
      .then(({ data }) => {
        setUser(data.user);
        localStorage.setItem("forum_user", JSON.stringify(data.user));
      })
      .catch(() => logout(false));
  }, []);

  async function authenticate(endpoint, payload) {
    setLoading(true);
    try {
      const { data } = await api.post(endpoint, payload);
      localStorage.setItem("forum_token", data.token);
      localStorage.setItem("forum_user", JSON.stringify(data.user));
      setUser(data.user);
      return data.user;
    } catch (error) {
      toast.error(error.response?.data?.message || "Authentication failed");
      throw error;
    } finally {
      setLoading(false);
    }
  }

  function logout(showToast = true) {
    localStorage.removeItem("forum_token");
    localStorage.removeItem("forum_user");
    setUser(null);
    if (showToast) toast.success("Signed out");
  }

  const value = useMemo(
    () => ({
      user,
      loading,
      isAdmin: user?.role === "admin",
      login: (payload) => authenticate("/auth/login", payload),
      register: (payload) => authenticate("/auth/register", payload),
      logout,
      setUser
    }),
    [user, loading]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  return useContext(AuthContext);
}
