import { CatalogProduct, Category, Order, Payment, Recommendation, RewardTransaction, User } from "@/types";

const now = new Date().toISOString();

export const categories: Category[] = [
  { id: "beans", name: "Coffee Beans", type: "coffee" },
  { id: "tools", name: "Brewing Tools", type: "tool" },
  { id: "espresso", name: "Espresso Bar", type: "coffee" },
  { id: "manual", name: "Manual Brewing", type: "tool" }
];

export const roastLevels = ["Light", "Medium", "Medium-Dark", "Dark"];
export const grindTypes = ["Whole Bean", "Espresso", "Moka Pot", "Pour Over", "French Press", "Turkish"];
export const flavorProfiles = ["Chocolate", "Caramel", "Citrus", "Floral", "Nutty", "Spiced", "Berry", "Molasses"];
export const origins = ["Yirgacheffe", "Sidamo", "Colombia Huila", "Brazil Cerrado", "Yemen Haraz", "Guatemala Antigua", "Kenya Nyeri", "Costa Rica Tarrazu"];

export const products: CatalogProduct[] = [
  {
    id: "bean-yirgacheffe", name: "Yirgacheffe Silk Reserve", slug: "yirgacheffe-silk-reserve", kind: "coffee", category: "beans",
    description: "A luminous Ethiopian cup with jasmine aroma, citrus lift, and a tea-like finish for slow mornings.",
    price: 420, image: "https://images.unsplash.com/photo-1442512595331-e89e73853f31?auto=format&fit=crop&w=1200&q=80", popularity: 96, newest: true,
    inventory: { stock: 34, available: true, lowStockThreshold: 8 }, tags: ["premium", "filter"], createdAt: now,
    origin: "Yirgacheffe", roastLevel: "Light", grindTypes, flavorProfiles: ["Citrus", "Floral"], altitude: "1,900m"
  },
  {
    id: "bean-haraz", name: "Yemen Haraz Copper Lot", slug: "yemen-haraz-copper-lot", kind: "coffee", category: "beans",
    description: "Deep dried fruit, cardamom warmth, and cocoa body inspired by the old trade routes of Arabic coffee.",
    price: 680, image: "https://images.unsplash.com/photo-1511537190424-bbbab87ac5eb?auto=format&fit=crop&w=1200&q=80", popularity: 99, newest: true,
    inventory: { stock: 18, available: true, lowStockThreshold: 6 }, tags: ["arabic", "rare"], createdAt: now,
    origin: "Yemen Haraz", roastLevel: "Medium-Dark", grindTypes, flavorProfiles: ["Spiced", "Chocolate", "Molasses"], altitude: "2,100m"
  },
  {
    id: "bean-brazil", name: "Brazil Cerrado Velvet", slug: "brazil-cerrado-velvet", kind: "coffee", category: "espresso",
    description: "Comforting chocolate, roasted almond, and low acidity for a reliable espresso base.",
    price: 310, image: "https://images.unsplash.com/photo-1497935586351-b67a49e012bf?auto=format&fit=crop&w=1200&q=80", popularity: 88, newest: false,
    inventory: { stock: 57, available: true, lowStockThreshold: 10 }, tags: ["espresso"], createdAt: now,
    origin: "Brazil Cerrado", roastLevel: "Medium", grindTypes, flavorProfiles: ["Chocolate", "Nutty"]
  },
  {
    id: "bean-colombia", name: "Colombia Huila Golden Hour", slug: "colombia-huila-golden-hour", kind: "coffee", category: "beans",
    description: "Balanced caramel sweetness, red apple acidity, and a polished clean finish.",
    price: 390, image: "https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=1200&q=80", popularity: 84, newest: false,
    inventory: { stock: 41, available: true, lowStockThreshold: 8 }, tags: ["balanced"], createdAt: now,
    origin: "Colombia Huila", roastLevel: "Medium", grindTypes, flavorProfiles: ["Caramel", "Citrus"]
  },
  {
    id: "bean-guatemala", name: "Guatemala Antigua Ember", slug: "guatemala-antigua-ember", kind: "coffee", category: "beans",
    description: "Velvety cocoa, orange peel, and baking spice with a strong milk-drink performance.",
    price: 450, image: "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=1200&q=80", popularity: 82, newest: false,
    inventory: { stock: 22, available: true, lowStockThreshold: 6 }, tags: ["milk"], createdAt: now,
    origin: "Guatemala Antigua", roastLevel: "Medium-Dark", grindTypes, flavorProfiles: ["Chocolate", "Spiced"]
  },
  {
    id: "bean-kenya", name: "Kenya Nyeri Bright Crown", slug: "kenya-nyeri-bright-crown", kind: "coffee", category: "beans",
    description: "Blackcurrant brightness, citrus snap, and a syrupy finish for adventurous filter brewing.",
    price: 520, image: "https://images.unsplash.com/photo-1511920170033-f8396924c348?auto=format&fit=crop&w=1200&q=80", popularity: 79, newest: true,
    inventory: { stock: 15, available: true, lowStockThreshold: 6 }, tags: ["filter"], createdAt: now,
    origin: "Kenya Nyeri", roastLevel: "Light", grindTypes, flavorProfiles: ["Berry", "Citrus"]
  },
  {
    id: "bean-sidamo", name: "Sidamo Garden Roast", slug: "sidamo-garden-roast", kind: "coffee", category: "beans",
    description: "Soft florals, peach, and honey texture for a fragrant cup with elegant clarity.",
    price: 440, image: "https://images.unsplash.com/photo-1521302080395-7f35f21d067d?auto=format&fit=crop&w=1200&q=80", popularity: 76, newest: false,
    inventory: { stock: 26, available: true, lowStockThreshold: 8 }, tags: ["floral"], createdAt: now,
    origin: "Sidamo", roastLevel: "Light", grindTypes, flavorProfiles: ["Floral", "Caramel"]
  },
  {
    id: "bean-costa-rica", name: "Tarrazu House Espresso", slug: "tarrazu-house-espresso", kind: "coffee", category: "espresso",
    description: "A refined espresso with brown sugar, orange, and rounded body for daily rituals.",
    price: 360, image: "https://images.unsplash.com/photo-1507133750040-4a8f57021571?auto=format&fit=crop&w=1200&q=80", popularity: 81, newest: false,
    inventory: { stock: 49, available: true, lowStockThreshold: 10 }, tags: ["espresso"], createdAt: now,
    origin: "Costa Rica Tarrazu", roastLevel: "Medium", grindTypes, flavorProfiles: ["Caramel", "Citrus"]
  },
  {
    id: "tool-v60", name: "Copper V60 Pour Over Set", slug: "copper-v60-pour-over-set", kind: "tool", category: "manual",
    description: "A precise pour-over kit with copper stand, glass server, and ceramic dripper.",
    price: 1200, image: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&w=1200&q=80", popularity: 91, newest: true,
    inventory: { stock: 12, available: true, lowStockThreshold: 4 }, tags: ["manual"], createdAt: now, toolType: "Pour Over", material: "Copper, ceramic, glass"
  },
  {
    id: "tool-grinder", name: "Burr Grinder Pro", slug: "burr-grinder-pro", kind: "tool", category: "tools",
    description: "Consistent burr grinding for espresso, moka pot, and filter recipes.",
    price: 3200, image: "https://images.unsplash.com/photo-1610889556528-9a770e32642f?auto=format&fit=crop&w=1200&q=80", popularity: 94, newest: false,
    inventory: { stock: 7, available: true, lowStockThreshold: 3 }, tags: ["grinder"], createdAt: now, toolType: "Grinder", material: "Steel"
  },
  {
    id: "tool-moka", name: "Classic Moka Pot", slug: "classic-moka-pot", kind: "tool", category: "tools",
    description: "A stovetop essential for bold Egyptian home espresso rituals.",
    price: 850, image: "https://images.unsplash.com/photo-1525088553748-01d6e210e00b?auto=format&fit=crop&w=1200&q=80", popularity: 86, newest: false,
    inventory: { stock: 25, available: true, lowStockThreshold: 5 }, tags: ["moka"], createdAt: now, toolType: "Moka Pot", material: "Aluminum"
  },
  {
    id: "tool-scale", name: "Barista Precision Scale", slug: "barista-precision-scale", kind: "tool", category: "tools",
    description: "Fast-response digital scale with timer for repeatable brewing.",
    price: 980, image: "https://images.unsplash.com/photo-1559056199-641a0ac8b55e?auto=format&fit=crop&w=1200&q=80", popularity: 72, newest: true,
    inventory: { stock: 20, available: true, lowStockThreshold: 5 }, tags: ["scale"], createdAt: now, toolType: "Scale", material: "Glass, polymer"
  },
  {
    id: "tool-french", name: "Walnut French Press", slug: "walnut-french-press", kind: "tool", category: "manual",
    description: "A warm walnut and glass press for rich immersion brewing.",
    price: 740, image: "https://images.unsplash.com/photo-1541167760496-1628856ab772?auto=format&fit=crop&w=1200&q=80", popularity: 70, newest: false,
    inventory: { stock: 16, available: true, lowStockThreshold: 4 }, tags: ["immersion"], createdAt: now, toolType: "French Press", material: "Walnut, glass, steel"
  }
];

export const sampleUsers: User[] = [
  { id: "user-nour", uid: "user-nour", name: "Nour Hassan", email: "nour@example.com", phone: "+201001112223", role: "customer", createdAt: now, loyaltyPoints: 520 },
  { id: "user-karim", uid: "user-karim", name: "Karim Adel", email: "karim@example.com", phone: "+201112223334", role: "customer", createdAt: now, loyaltyPoints: 340 },
  { id: "admin-demo", uid: "admin-demo", name: "Finjan Admin", email: "admin@finjan.local", role: "admin", createdAt: now, loyaltyPoints: 0 }
];

export const sampleOrders: Order[] = Array.from({ length: 5 }).map((_, index) => ({
  id: `order-sample-${index + 1}`,
  userId: index % 2 ? "user-karim" : "user-nour",
  items: [{ id: products[index].id, name: products[index].name, type: "product", quantity: 1, price: products[index].price }],
  subtotal: products[index].price,
  discount: index === 2 ? 50 : 0,
  total: products[index].price - (index === 2 ? 50 : 0),
  status: ["Pending", "Preparing", "Out for Delivery", "Delivered", "Delivered"][index] as Order["status"],
  deliveryStatus: ["Pending", "Preparing", "Out for Delivery", "Delivered", "Delivered"][index] as Order["deliveryStatus"],
  paymentStatus: "success",
  paymentId: `payment-sample-${index + 1}`,
  createdAt: now
}));

export const samplePayments: Payment[] = sampleOrders.map((order) => ({
  id: order.paymentId || `payment-${order.id}`,
  orderId: order.id,
  userId: order.userId,
  amount: order.total,
  method: "Fake Card",
  status: "success",
  createdAt: order.createdAt,
  reference: `FIN-${order.id.toUpperCase()}`
}));

export const sampleRewards: RewardTransaction[] = sampleOrders.map((order) => ({
  id: `reward-${order.id}`,
  userId: order.userId,
  type: "earn",
  points: Math.floor(order.total / 10),
  amount: order.total,
  createdAt: order.createdAt,
  note: `Earned from ${order.id}`
}));

export const recommendationSamples: Recommendation[] = [
  { id: "rec-1", productId: "bean-haraz", reason: "For customers who like spiced Arabic cups and medium-dark roasts.", score: 98 },
  { id: "rec-2", productId: "tool-v60", reason: "Pairs beautifully with light Ethiopian and Kenyan beans.", score: 91 },
  { id: "rec-3", productId: "bean-brazil", reason: "A stable espresso base for custom blends.", score: 87 }
];
