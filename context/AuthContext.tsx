"use client";

import { onAuthStateChanged, User as FirebaseUser } from "firebase/auth";
import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { logout as firebaseLogout } from "@/lib/firebase/auth";
import { auth } from "@/lib/firebase/config";
import { ensureCustomerUser, getUser } from "@/lib/repositories/userRepository";
import { User } from "@/types";

type AuthContextValue = {
  firebaseUser: FirebaseUser | null;
  appUser: User | null;
  loading: boolean;
  isAdmin: boolean;
  demoLogin: (role?: "customer" | "admin") => void;
  logout: () => Promise<void>;
};

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [firebaseUser, setFirebaseUser] = useState<FirebaseUser | null>(null);
  const [appUser, setAppUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!auth) {
      setFirebaseUser(null);
      setAppUser(null);
      setLoading(false);
      return;
    }
    return onAuthStateChanged(auth, async (user) => {
      setLoading(true);
      setFirebaseUser(user);
      if (!user) {
        setAppUser(null);
        setLoading(false);
        return;
      }
      const fallback = {
        id: user.uid,
        uid: user.uid,
        name: user.displayName || "Finjan Customer",
        email: user.email || "",
        photoURL: user.photoURL || undefined,
        role: "customer" as const,
        createdAt: new Date().toISOString(),
        loyaltyPoints: 0
      };
      try {
        const existing = await getUser(user.uid);
        setAppUser(existing ?? (await ensureCustomerUser(fallback)));
      } catch (error) {
        console.warn("Firebase auth succeeded, but the Firestore user document could not be loaded.", error);
        setAppUser(fallback);
      } finally {
        setLoading(false);
      }
    });
  }, []);

  const value = useMemo(
    () => ({
      firebaseUser,
      appUser,
      loading,
      isAdmin: appUser?.role === "admin",
      demoLogin: (role: "customer" | "admin" = "customer") =>
        setAppUser({ id: role === "admin" ? "admin-demo" : "demo-customer", uid: role === "admin" ? "admin-demo" : "demo-customer", name: role === "admin" ? "Finjan Admin" : "Finjan Guest", email: role === "admin" ? "admin@finjan.local" : "guest@finjan.local", role, createdAt: new Date().toISOString(), loyaltyPoints: 0 }),
      logout: async () => {
        await firebaseLogout();
        setFirebaseUser(null);
        setAppUser(null);
      }
    }),
    [firebaseUser, appUser, loading]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuth must be used inside AuthProvider");
  return context;
}
