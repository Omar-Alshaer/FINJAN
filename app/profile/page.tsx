"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/ui/Button";
import { AuthGate } from "@/components/auth/AuthGate";
import { Section, SectionHeading } from "@/components/ui/Section";
import { useAuth } from "@/context/AuthContext";
import { getCustomerProfile, saveCustomerProfile } from "@/lib/repositories/userRepository";
import { flavorProfiles, roastLevels } from "@/lib/seed/data";
import { CustomerProfile } from "@/types";

export default function ProfilePage() {
  const { appUser } = useAuth();
  const [profile, setProfile] = useState<CustomerProfile | null>(null);
  const [saved, setSaved] = useState(false);
  useEffect(() => { if (appUser) getCustomerProfile(appUser.id).then(setProfile); }, [appUser]);
  if (!appUser) return <AuthGate><Section><p className="text-finjan-cream/70">Loading profile...</p></Section></AuthGate>;
  if (!profile) return <AuthGate><Section><p className="text-finjan-cream/70">Loading profile...</p></Section></AuthGate>;
  return (
    <AuthGate>
    <Section>
      <SectionHeading title="Profile and preferences" text="Manage your address, preferred roast, flavor profile, and loyalty balance." />
      <div className="grid gap-8 lg:grid-cols-[1fr_340px]">
        <div className="luxury-card rounded-lg p-6">
          <h2 className="font-display text-3xl text-finjan-cream">{appUser?.name}</h2>
          <p className="text-finjan-beige/72">{appUser?.email}</p>
          <div className="mt-6 grid gap-4 md:grid-cols-2">
            {(["city", "area", "street", "building"] as const).map((field) => <input key={field} placeholder={field} value={profile.address?.[field] || ""} onChange={(event) => setProfile({ ...profile, address: { city: "", area: "", street: "", ...profile.address, [field]: event.target.value } })} className="focus-ring rounded-md border border-finjan-copper/30 bg-finjan-ink px-3 py-3 text-finjan-cream" />)}
            <select value={profile.favoriteRoastLevel || ""} onChange={(event) => setProfile({ ...profile, favoriteRoastLevel: event.target.value })} className="focus-ring rounded-md border border-finjan-copper/30 bg-finjan-ink px-3 py-3 text-finjan-cream"><option value="">Favorite roast</option>{roastLevels.map((item) => <option key={item}>{item}</option>)}</select>
            <select value={profile.favoriteFlavorProfile || ""} onChange={(event) => setProfile({ ...profile, favoriteFlavorProfile: event.target.value })} className="focus-ring rounded-md border border-finjan-copper/30 bg-finjan-ink px-3 py-3 text-finjan-cream"><option value="">Favorite flavor</option>{flavorProfiles.map((item) => <option key={item}>{item}</option>)}</select>
          </div>
          <Button className="mt-6" onClick={async () => { await saveCustomerProfile(profile); setSaved(true); }}>Save Profile</Button>
          {saved ? <span className="ml-4 text-sm text-finjan-copper">Saved</span> : null}
        </div>
        <aside className="luxury-card rounded-lg p-6"><p className="text-sm uppercase tracking-[0.18em] text-finjan-copper">Loyalty balance</p><p className="mt-3 font-display text-6xl text-finjan-cream">{profile.loyaltyPoints}</p><p className="mt-3 text-sm text-finjan-beige/72">Redeem points during checkout for EGP discounts.</p></aside>
      </div>
    </Section>
    </AuthGate>
  );
}
