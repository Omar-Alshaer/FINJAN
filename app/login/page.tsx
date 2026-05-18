"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/Button";
import { Logo } from "@/components/brand/Logo";
import { Section } from "@/components/ui/Section";
import { GoogleButton } from "@/components/auth/GoogleButton";
import { useAuth } from "@/context/AuthContext";
import { isFirebaseConfigured } from "@/lib/firebase/config";
import { loginWithEmail, loginWithGoogle, resetPassword } from "@/lib/firebase/auth";
import { validateEmail, validatePassword } from "@/lib/services/authValidation";

export default function LoginPage() {
  const router = useRouter();
  const { appUser, demoLogin } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState<"email" | "google" | "">("");

  useEffect(() => {
    if (appUser) router.replace("/");
  }, [appUser, router]);

  async function submit() {
    const emailError = validateEmail(email);
    const passwordError = validatePassword(password);
    if (emailError || passwordError) return setMessage(emailError || passwordError);
    try {
      setLoading("email");
      await loginWithEmail(email.trim(), password);
      setMessage("Logged in. Redirecting...");
      router.replace("/");
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Login failed.");
    } finally {
      setLoading("");
    }
  }
  async function googleSubmit() {
    try {
      setLoading("google");
      setMessage("Opening Google sign-in...");
      await loginWithGoogle();
      setMessage("Google sign-in complete. Redirecting...");
      router.replace("/");
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Google sign-in failed.");
    } finally {
      setLoading("");
    }
  }
  return (
    <Section className="max-w-2xl">
      <div className="luxury-card rounded-lg p-8 text-center">
        <Logo variant="full" size="xl" priority className="mx-auto mb-6" />
        <h1 className="font-display text-4xl text-finjan-cream">Welcome back</h1>
        <div className="mx-auto mt-6 grid max-w-md gap-4 text-left">
          <input placeholder="Email" type="email" value={email} onChange={(event) => setEmail(event.target.value)} className="focus-ring rounded-md border border-finjan-copper/30 bg-finjan-ink px-3 py-3 text-finjan-cream placeholder:text-finjan-cream/36" />
          <input placeholder="Password" type="password" value={password} onChange={(event) => setPassword(event.target.value)} className="focus-ring rounded-md border border-finjan-copper/30 bg-finjan-ink px-3 py-3 text-finjan-cream placeholder:text-finjan-cream/36" />
          <Button onClick={submit} disabled={Boolean(loading)}>{loading === "email" ? "Logging in..." : "Login"}</Button>
          <button className="text-sm text-finjan-copper" onClick={() => resetPassword(email).then(() => setMessage("Password reset sent.")).catch((error) => setMessage(error.message))}>Forgot password?</button>
          {!isFirebaseConfigured ? <div className="grid gap-2 sm:grid-cols-2"><Button variant="ghost" onClick={() => { demoLogin("customer"); setMessage("Demo customer active."); router.replace("/"); }}>Demo Customer</Button><Button variant="ghost" onClick={() => { demoLogin("admin"); setMessage("Demo admin active."); router.replace("/admin"); }}>Demo Admin</Button></div> : null}
          <Button href="/register" variant="secondary">Create Account</Button>
          <div className="my-2 flex items-center gap-3 text-xs uppercase tracking-[0.18em] text-finjan-beige/55">
            <span className="h-px flex-1 bg-finjan-copper/25" />
            <span>or continue with</span>
            <span className="h-px flex-1 bg-finjan-copper/25" />
          </div>
          <GoogleButton onClick={googleSubmit} disabled={Boolean(loading)}>{loading === "google" ? "Connecting..." : "Google"}</GoogleButton>
        </div>
        {message ? <p className="mt-5 text-sm text-finjan-copper">{message}</p> : null}
      </div>
    </Section>
  );
}
