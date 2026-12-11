import React, { createContext, useContext, useState, useEffect } from "react";
import API_BASE from "../config/api.js";

const AuthContext = createContext(undefined);

function clearStoredSession() {
  localStorage.removeItem("dsac_token");
  localStorage.removeItem("dsac_user");
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  // Load the saved session, then refresh the user in the background.
  useEffect(() => {
    const savedToken = localStorage.getItem("dsac_token");
    const savedUser = localStorage.getItem("dsac_user");

    if (savedToken && savedUser) {
      try {
        setToken(savedToken);
        setUser(JSON.parse(savedUser));
      } catch {
        clearStoredSession();
      }
    }
    setIsLoading(false);

    if (!savedToken) return;

    let cancelled = false;
    fetch(`${API_BASE}/user/profile`, {
      headers: { Authorization: `Bearer ${savedToken}` },
    })
      .then(async (res) => {
        if (cancelled) return;
        if (res.status === 401) {
          clearStoredSession();
          setToken(null);
          setUser(null);
          return;
        }
        if (!res.ok) return;
        const data = await res.json();
        if (data.user) {
          setUser(data.user);
          localStorage.setItem("dsac_user", JSON.stringify(data.user));
        }
      })
      .catch(() => {
        // Offline or server error: keep the saved session.
      });

    return () => {
      cancelled = true;
    };
  }, []);

  const login = async (email, password) => {
    try {
      const res = await fetch(`${API_BASE}/auth/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        return {
          success: false,
          message: data.message || "Login failed",
        };
      }
      setToken(data.token);
      setUser(data.user);
      localStorage.setItem("dsac_token", data.token);
      localStorage.setItem("dsac_user", JSON.stringify(data.user));
      return { success: true, message: "Login successful" };
    } catch {
      return {
        success: false,
        message: "Network error. Please try again.",
      };
    }
  };

  const signup = async (signupData) => {
    try {
      const res = await fetch(`${API_BASE}/auth/signup`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(signupData),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        return {
          success: false,
          message: data.message || "Signup failed",
        };
      }
      setToken(data.token);
      setUser(data.user);
      localStorage.setItem("dsac_token", data.token);
      localStorage.setItem("dsac_user", JSON.stringify(data.user));
      return { success: true, message: "Account created successfully" };
    } catch {
      return {
        success: false,
        message: "Network error. Please try again.",
      };
    }
  };

  const logout = () => {
    setToken(null);
    setUser(null);
    clearStoredSession();
  };

  const updateUser = (updatedUser) => {
    setUser(updatedUser);
    localStorage.setItem("dsac_user", JSON.stringify(updatedUser));
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        isAuthenticated: Boolean(token && user),
        isLoading,
        login,
        signup,
        logout,
        updateUser,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuth must be used within an AuthProvider");
  return context;
}
