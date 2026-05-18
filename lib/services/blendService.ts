import { BlendItem, CoffeeBean, CustomBlend } from "@/types";

export function validateBlend(items: BlendItem[]) {
  if (items.length < 2) return "Select at least two beans.";
  const total = items.reduce((sum, item) => sum + Number(item.ratio || 0), 0);
  if (total !== 100) return `Blend ratio must equal 100%. Current total is ${total}%.`;
  return "";
}

export function calculateBlendPrice(items: BlendItem[]) {
  return Math.round(items.reduce((sum, item) => sum + (item.price * item.ratio) / 100, 0));
}

export function buildBlend(name: string, beans: CoffeeBean[], ratios: Record<string, number>, grindType: string): CustomBlend {
  const items = beans
    .filter((bean) => ratios[bean.id] > 0)
    .map((bean) => ({ beanId: bean.id, beanName: bean.name, ratio: Number(ratios[bean.id]), price: bean.price }));
  return {
    id: `blend-${Date.now()}`,
    name,
    items,
    grindType,
    totalPrice: calculateBlendPrice(items)
  };
}
