"use client";

import { doc, getDoc, getDocs, setDoc, collection } from "firebase/firestore";
import { db, isFirebaseConfigured } from "@/lib/firebase/config";
import { queueFirebaseWrite, withFirebaseTimeout } from "@/lib/firebase/safeFirebase";
import { sampleUsers } from "@/lib/seed/data";
import { CustomerProfile, User } from "@/types";

const userKey = "finjan-users";
const profileKey = "finjan-profiles";

function usersLocal(): User[] {
  if (typeof window === "undefined") return sampleUsers;
  const stored = localStorage.getItem(userKey);
  if (!stored) {
    localStorage.setItem(userKey, JSON.stringify(sampleUsers));
    return sampleUsers;
  }
  return JSON.parse(stored) as User[];
}

export async function upsertUserProfile(user: User) {
  if (!db || !isFirebaseConfigured) {
    const all = usersLocal();
    localStorage.setItem(userKey, JSON.stringify(all.some((item) => item.id === user.id) ? all.map((item) => (item.id === user.id ? { ...item, ...user } : item)) : [user, ...all]));
    return user;
  }
  queueFirebaseWrite(setDoc(doc(db, "users", user.id), user, { merge: true }), "Saving user profile");
  return user;
}

export async function ensureCustomerUser(user: User) {
  const existing = await getUser(user.id);
  const next: User = existing
    ? {
        ...existing,
        uid: existing.uid ?? user.uid ?? user.id,
        name: existing.name || user.name,
        email: existing.email || user.email,
        phone: existing.phone ?? user.phone,
        photoURL: existing.photoURL ?? user.photoURL,
        loyaltyPoints: existing.loyaltyPoints ?? user.loyaltyPoints ?? 0
      }
    : { ...user, uid: user.uid ?? user.id, role: "customer", loyaltyPoints: user.loyaltyPoints ?? 0 };
  return upsertUserProfile(next);
}

export async function getUsers(): Promise<User[]> {
  if (!db || !isFirebaseConfigured) return usersLocal();
  try {
    const snap = await withFirebaseTimeout(getDocs(collection(db, "users")), "Loading users");
    return snap.docs.map((item) => item.data() as User);
  } catch (error) {
    console.warn("Using local users because Firestore users were slow or unavailable.", error);
    return usersLocal();
  }
}

export async function getUser(id: string): Promise<User | undefined> {
  if (!db || !isFirebaseConfigured) return usersLocal().find((user) => user.id === id);
  try {
    const snap = await withFirebaseTimeout(getDoc(doc(db, "users", id)), "Loading user profile");
    return snap.exists() ? (snap.data() as User) : undefined;
  } catch (error) {
    console.warn("Unable to read user profile from Firestore.", error);
    return undefined;
  }
}

export async function getCustomerProfile(userId: string): Promise<CustomerProfile> {
  if (!db || !isFirebaseConfigured) {
    const stored = typeof window !== "undefined" ? localStorage.getItem(profileKey) : null;
    const profiles = stored ? (JSON.parse(stored) as CustomerProfile[]) : [];
    const user = usersLocal().find((item) => item.id === userId);
    return profiles.find((profile) => profile.userId === userId) ?? { userId, loyaltyPoints: user?.loyaltyPoints ?? 520, favoriteRoastLevel: "Medium", favoriteFlavorProfile: "Chocolate" };
  }
  try {
    const snap = await withFirebaseTimeout(getDoc(doc(db, "profiles", userId)), "Loading customer profile");
    if (snap.exists()) return snap.data() as CustomerProfile;
  } catch (error) {
    console.warn("Unable to read customer profile from Firestore.", error);
  }
  const user = await getUser(userId);
  return { userId, loyaltyPoints: user?.loyaltyPoints ?? 0 };
}

export async function saveCustomerProfile(profile: CustomerProfile) {
  if (!db || !isFirebaseConfigured) {
    const stored = localStorage.getItem(profileKey);
    const profiles = stored ? (JSON.parse(stored) as CustomerProfile[]) : [];
    const next = profiles.some((item) => item.userId === profile.userId) ? profiles.map((item) => (item.userId === profile.userId ? profile : item)) : [profile, ...profiles];
    localStorage.setItem(profileKey, JSON.stringify(next));
    return profile;
  }
  queueFirebaseWrite(setDoc(doc(db, "profiles", profile.userId), profile, { merge: true }), "Saving customer profile");
  return profile;
}

export async function adjustLoyaltyPoints(userId: string, delta: number) {
  const user = await getUser(userId);
  const nextPoints = Math.max(0, (user?.loyaltyPoints ?? 0) + delta);
  if (user) await upsertUserProfile({ ...user, loyaltyPoints: nextPoints });

  const profile = await getCustomerProfile(userId);
  await saveCustomerProfile({ ...profile, loyaltyPoints: nextPoints });
  return nextPoints;
}
