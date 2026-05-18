"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/Button";
import { Logo } from "@/components/brand/Logo";
import { Section } from "@/components/ui/Section";
import { GoogleButton } from "@/components/auth/GoogleButton";
import { useAuth } from "@/context/AuthContext";
import { loginWithGoogle, registerWithEmail } from "@/lib/firebase/auth";
import { normalizeEgyptPhone, validateEgyptPhone, validateEmail, validatePassword } from "@/lib/services/authValidation";

export default function RegisterPage() {
  const router = useRouter();
  const { appUser } = useAuth();
  const [form, setForm] = useState({ name: "", email: "", phone: "", password: "" });
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState<"email" | "google" | "">("");

  useEffect(() => {
    if (appUser) router.replace("/");
  }, [appUser, router]);

  async function submit() {
    const nameError = form.name.trim().length < 2 ? "Name must be at least 2 characters." : "";
    const emailError = validateEmail(form.email);
    const phoneError = validateEgyptPhone(form.phone);
    const passwordError = validatePassword(form.password);
    if (nameError || emailError || phoneError || passwordError) return setMessage(nameError || emailError || phoneError || passwordError);
    try {
      setLoading("email");
      await registerWithEmail(form.name.trim(), form.email.trim(), form.password, normalizeEgyptPhone(form.phone));
      setMessage("Account created. Redirecting...");
      router.replace("/");
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Registration failed.");
    } finally {
      setLoading("");
    }
  }
  async function googleSubmit() {
    try {
      setLoading("google");
      setMessage("Opening Google sign-up...");
      await loginWithGoogle();
      setMessage("Google account connected. Redirecting...");
      router.replace("/");
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Google sign-up failed.");
    } finally {
      setLoading("");
    }
  }
  return (
    <Section className="max-w-2xl">
      <div className="luxury-card rounded-lg p-8 text-center">
        <Logo variant="full" size="xl" priority className="mx-auto mb-6" />
        <h1 className="font-display text-4xl text-finjan-cream">Create your Finjan account</h1>
        <div className="mx-auto mt-6 grid max-w-md gap-4 text-left">
          <input placeholder="Full name" value={form.name} onChange={(event) => setForm({ ...form, name: event.target.value })} className="focus-ring rounded-md border border-finjan-copper/30 bg-finjan-ink px-3 py-3 text-finjan-cream placeholder:text-finjan-cream/36" />
          <input placeholder="Email" type="email" value={form.email} onChange={(event) => setForm({ ...form, email: event.target.value })} className="focus-ring rounded-md border border-finjan-copper/30 bg-finjan-ink px-3 py-3 text-finjan-cream placeholder:text-finjan-cream/36" />
          <input placeholder="Egyptian phone, e.g. 01012345678" type="tel" value={form.phone} onChange={(event) => setForm({ ...form, phone: event.target.value })} className="focus-ring rounded-md border border-finjan-copper/30 bg-finjan-ink px-3 py-3 text-finjan-cream placeholder:text-finjan-cream/36" />
          <input placeholder="Password" type="password" value={form.password} onChange={(event) => setForm({ ...form, password: event.target.value })} className="focus-ring rounded-md border border-finjan-copper/30 bg-finjan-ink px-3 py-3 text-finjan-cream placeholder:text-finjan-cream/36" />
          <Button onClick={submit} disabled={Boolean(loading)}>{loading === "email" ? "Creating..." : "Register"}</Button>
          <Button href="/login" variant="secondary">Already have an account</Button>
          <div className="my-2 flex items-center gap-3 text-xs uppercase tracking-[0.18em] text-finjan-beige/55">
            <span className="h-px flex-1 bg-finjan-copper/25" />
            <span>or sign up with</span>
            <span className="h-px flex-1 bg-finjan-copper/25" />
          </div>
          <GoogleButton onClick={googleSubmit} disabled={Boolean(loading)}>{loading === "google" ? "Connecting..." : "Google"}</GoogleButton>
        </div>
        {message ? <p className="mt-5 text-sm text-finjan-copper">{message}</p> : null}
      </div>
    </Section>
  );
}
