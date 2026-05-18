import { Payment } from "@/types";

export async function processFakePayment(userId: string, amount: number, method: string, forceSuccess = false): Promise<Payment> {
  await new Promise((resolve) => setTimeout(resolve, 1100));
  const success = forceSuccess || Math.random() > 0.18;
  return {
    id: `payment-${Date.now()}`,
    userId,
    amount,
    method,
    status: success ? "success" : "failed",
    createdAt: new Date().toISOString(),
    reference: `FIN-${Math.random().toString(36).slice(2, 9).toUpperCase()}`
  };
}
