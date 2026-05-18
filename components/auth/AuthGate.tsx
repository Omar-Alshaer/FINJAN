"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/Button";
import { Section } from "@/components/ui/Section";
import { useAuth } from "@/context/AuthContext";

export function AuthGate({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const { appUser, loading } = useAuth();

  useEffect(() => {
    if (!loading && !appUser) router.replace("/login");
  }, [appUser, loading, router]);

  if (loading) return <Section><p className="text-finjan-cream/70">Checking your session...</p></Section>;
  if (!appUser) {
    return (
      <Section className="max-w-2xl">
        <div className="luxury-card rounded-lg p-8 text-center">
          <h1 className="font-display text-3xl text-finjan-cream">Please login</h1>
          <p className="mt-3 text-sm text-finjan-beige/72">Sign in to continue to your Finjan account.</p>
          <Button href="/login" className="mt-6">Login</Button>
        </div>
      </Section>
    );
  }
  return <>{children}</>;
}

export function AdminGate({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const { appUser, loading, isAdmin } = useAuth();

  useEffect(() => {
    if (loading) return;
    if (!appUser) router.replace("/login");
    else if (!isAdmin) router.replace("/");
  }, [appUser, isAdmin, loading, router]);

  if (loading) return <Section><p className="text-finjan-cream/70">Checking admin access...</p></Section>;
  if (!appUser) {
    return (
      <Section className="max-w-2xl">
        <div className="luxury-card rounded-lg p-8 text-center">
          <h1 className="font-display text-3xl text-finjan-cream">Please login</h1>
          <p className="mt-3 text-sm text-finjan-beige/72">Admin pages require an authenticated admin account.</p>
          <Button href="/login" className="mt-6">Login</Button>
        </div>
      </Section>
    );
  }
  if (!isAdmin) {
    return (
      <Section className="max-w-2xl">
        <div className="luxury-card rounded-lg p-8 text-center">
          <h1 className="font-display text-3xl text-finjan-cream">Access denied</h1>
          <p className="mt-3 text-sm text-finjan-beige/72">This area is reserved for Finjan admins.</p>
          <Button href="/" className="mt-6">Back Home</Button>
        </div>
      </Section>
    );
  }
  return <>{children}</>;
}
