import React, { createContext, useContext, useState, useCallback } from "react";
import { useQueryClient } from "@tanstack/react-query";
import {
  useGetCurrentUser,
  useLogin,
  useSignup,
  useLogout,
  getGetCurrentUserQueryKey,
} from "@workspace/api-client-react";
import type { User } from "@workspace/api-client-react";

interface AuthContextValue {
  user: User | undefined;
  isLoading: boolean;
  authModalOpen: boolean;
  authModalMode: "login" | "signup";
  openAuthModal: (mode?: "login" | "signup") => void;
  closeAuthModal: () => void;
  login: (email: string, password: string) => Promise<void>;
  signup: (name: string, email: string, phone: string, password: string) => Promise<void>;
  logout: () => Promise<void>;
  loginError: string | null;
  signupError: string | null;
  isSubmitting: boolean;
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const queryClient = useQueryClient();
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [authModalMode, setAuthModalMode] = useState<"login" | "signup">("login");
  const [loginError, setLoginError] = useState<string | null>(null);
  const [signupError, setSignupError] = useState<string | null>(null);

  const { data: user, isLoading } = useGetCurrentUser({
    query: { retry: false, queryKey: getGetCurrentUserQueryKey() },
  });

  const loginMutation = useLogin();
  const signupMutation = useSignup();
  const logoutMutation = useLogout();

  const openAuthModal = useCallback((mode: "login" | "signup" = "login") => {
    setLoginError(null);
    setSignupError(null);
    setAuthModalMode(mode);
    setAuthModalOpen(true);
  }, []);

  const closeAuthModal = useCallback(() => {
    setAuthModalOpen(false);
  }, []);

  const login = useCallback(
    async (email: string, password: string) => {
      setLoginError(null);
      try {
        await loginMutation.mutateAsync({ data: { email, password } });
        await queryClient.invalidateQueries({ queryKey: getGetCurrentUserQueryKey() });
        setAuthModalOpen(false);
      } catch (err) {
        setLoginError(
          err && typeof err === "object" && "error" in err
            ? String((err as { error: string }).error)
            : "Invalid email or password",
        );
        throw err;
      }
    },
    [loginMutation, queryClient],
  );

  const signup = useCallback(
    async (name: string, email: string, phone: string, password: string) => {
      setSignupError(null);
      try {
        await signupMutation.mutateAsync({ data: { name, email, phone, password } });
        await queryClient.invalidateQueries({ queryKey: getGetCurrentUserQueryKey() });
        setAuthModalOpen(false);
      } catch (err) {
        setSignupError(
          err && typeof err === "object" && "error" in err
            ? String((err as { error: string }).error)
            : "Unable to create account",
        );
        throw err;
      }
    },
    [signupMutation, queryClient],
  );

  const logout = useCallback(async () => {
    await logoutMutation.mutateAsync();
    await queryClient.invalidateQueries({ queryKey: getGetCurrentUserQueryKey() });
  }, [logoutMutation, queryClient]);

  return (
    <AuthContext.Provider
      value={{
        user,
        isLoading,
        authModalOpen,
        authModalMode,
        openAuthModal,
        closeAuthModal,
        login,
        signup,
        logout,
        loginError,
        signupError,
        isSubmitting: loginMutation.isPending || signupMutation.isPending,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}
