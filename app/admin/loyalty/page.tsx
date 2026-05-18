"use client";

import { useEffect, useState } from "react";
import { AdminShell } from "@/components/admin/AdminShell";
import { getRewardTransactions } from "@/lib/repositories/orderRepository";
import { RewardTransaction } from "@/types";

export default function AdminLoyaltyPage() {
  const [rewards, setRewards] = useState<RewardTransaction[]>([]);
  useEffect(() => { getRewardTransactions().then(setRewards); }, []);
  return <AdminShell title="Loyalty overview"><div className="luxury-card rounded-lg p-6"><h2 className="font-display text-2xl text-finjan-cream">Activity</h2><div className="mt-5 space-y-3">{rewards.map((reward) => <div key={reward.id} className="flex justify-between rounded-md border border-finjan-copper/15 bg-finjan-cream/7 p-3 text-sm text-finjan-beige/82"><span>{reward.note}</span><span className="text-finjan-copper">{reward.type === "earn" ? "+" : "-"}{reward.points} pts</span></div>)}</div><div className="mt-6 rounded-md border border-finjan-copper/25 p-4 text-sm text-finjan-beige/76">Current demo rule: earn 1 point per 10 EGP. Redeem blocks of 100 points for 25 EGP during checkout.</div></div></AdminShell>;
}
