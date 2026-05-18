"use client";

import {
  createUserWithEmailAndPassword,
  sendPasswordResetEmail,
  signInWithEmailAndPassword,
  signInWithPopup,
  signOut,
  updateProfile
} from "firebase/auth";
import { auth, authReady, googleProvider, isFirebaseConfigured } from "./config";
import { ensureCustomerUser, upsertUserProfile } from "@/lib/repositories/userRepository";

function authMessage(error: unknown) {
  const code = typeof error === "object" && error && "code" in error ? String((error as { code?: string }).code) : "";
  switch (code) {
    case "auth/invalid-credential":
    case "auth/wrong-password":
    case "auth/user-not-found":
      return "Email or password is incorrect.";
    case "auth/email-already-in-use":
      return "An account already exists for this email. Please log in instead.";
    case "auth/weak-password":
      return "Password must be at least 6 characters.";
    case "auth/invalid-email":
      return "Please enter a valid email address.";
    case "auth/popup-closed-by-user":
      return "Google sign-in was closed before it finished.";
    case "auth/unauthorized-domain":
      return "This domain is not authorized for Firebase Authentication. Add localhost and your production domain in Firebase Auth settings.";
    case "auth/operation-not-allowed":
      return "This Firebase sign-in provider is not enabled yet.";
    default:
      return error instanceof Error ? error.message : "Authentication failed.";
  }
}

async function ensureGoogleUserDocument(user: {
  uid: string;
  displayName: string | null;
  email: string | null;
  photoURL: string | null;
}) {
  return ensureCustomerUser({
    id: user.uid,
    uid: user.uid,
    name: user.displayName || "Finjan Guest",
    email: user.email || "",
    photoURL: user.photoURL || undefined,
    role: "customer",
    createdAt: new Date().toISOString(),
    loyaltyPoints: 0
  });
}

function toFriendlyAuthError(error: unknown) {
  return new Error(authMessage(error));
}

export async function registerWithEmail(name: string, email: string, password: string, phone?: string) {
  if (!auth || !isFirebaseConfigured) throw new Error("Firebase is not configured.");
  try {
    const credential = await createUserWithEmailAndPassword(auth, email, password);
    await updateProfile(credential.user, { displayName: name });
    await upsertUserProfile({
      id: credential.user.uid,
      uid: credential.user.uid,
      name,
      email,
      phone,
      role: "customer",
      createdAt: new Date().toISOString(),
      loyaltyPoints: 0
    });
    return credential.user;
  } catch (error) {
    throw toFriendlyAuthError(error);
  }
}

export async function loginWithEmail(email: string, password: string) {
  if (!auth || !isFirebaseConfigured) throw new Error("Firebase is not configured.");
  try {
    return await signInWithEmailAndPassword(auth, email, password);
  } catch (error) {
    throw toFriendlyAuthError(error);
  }
}

export async function loginWithGoogle() {
  if (!auth || !isFirebaseConfigured) throw new Error("Firebase is not configured.");
  try {
    await authReady;
    const credential = await signInWithPopup(auth, googleProvider);
    await ensureGoogleUserDocument(credential.user);
    return credential.user;
  } catch (error) {
    throw toFriendlyAuthError(error);
  }
}

export async function logout() {
  if (!auth) return;
  await signOut(auth);
}

export async function resetPassword(email: string) {
  if (!auth || !isFirebaseConfigured) throw new Error("Firebase is not configured.");
  await sendPasswordResetEmail(auth, email);
}
