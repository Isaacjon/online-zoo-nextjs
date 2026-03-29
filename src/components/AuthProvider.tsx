"use client";

import { useRouter } from "next/navigation";
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";
import type { UserProfile } from "@/lib/api/types";
import { clearToken, getProfile, initAuth } from "@/lib/auth";

type AuthContextValue = {
  profile: UserProfile | null;
  refresh: () => Promise<void>;
  signOut: () => void;
  syncFromStorage: () => void;
};

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const [profile, setProfile] = useState<UserProfile | null>(null);

  const refresh = useCallback(async () => {
    await initAuth();
    setProfile(getProfile());
  }, []);

  useEffect(() => {
    void refresh();
  }, [refresh]);

  const signOut = useCallback(() => {
    clearToken();
    setProfile(null);
    router.push("/");
    router.refresh();
  }, [router]);

  const syncFromStorage = useCallback(() => {
    setProfile(getProfile());
  }, []);

  return (
    <AuthContext.Provider value={{ profile, refresh, signOut, syncFromStorage }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error("useAuth must be used within AuthProvider");
  }
  return ctx;
}
