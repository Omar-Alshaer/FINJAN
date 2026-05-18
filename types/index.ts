export type Role = "customer" | "admin";
export type ProductKind = "coffee" | "tool";
export type OrderStatus = "Pending" | "Preparing" | "Out for Delivery" | "Delivered" | "Cancelled";
export type PaymentStatus = "pending" | "success" | "failed";

export interface Address {
  city: string;
  area: string;
  street: string;
  building?: string;
}

export interface User {
  id: string;
  uid?: string;
  name: string;
  email: string;
  phone?: string;
  photoURL?: string;
  role: Role;
  createdAt: string;
  loyaltyPoints?: number;
}

export interface CustomerProfile {
  userId: string;
  address?: Address;
  favoriteRoastLevel?: string;
  favoriteFlavorProfile?: string;
  preferredGrindType?: string;
  loyaltyPoints: number;
}

export interface Admin extends User {
  role: "admin";
  permissions: string[];
}

export interface Category {
  id: string;
  name: string;
  type: ProductKind | "all";
}

export interface Inventory {
  stock: number;
  available: boolean;
  lowStockThreshold: number;
}

export interface Product {
  id: string;
  name: string;
  slug: string;
  kind: ProductKind;
  category: string;
  description: string;
  price: number;
  image: string;
  popularity: number;
  newest: boolean;
  inventory: Inventory;
  tags: string[];
  createdAt: string;
}

export interface CoffeeBean extends Product {
  kind: "coffee";
  origin: string;
  roastLevel: string;
  grindTypes: string[];
  flavorProfiles: string[];
  altitude?: string;
}

export interface BrewingTool extends Product {
  kind: "tool";
  toolType: string;
  material?: string;
}

export type CatalogProduct = CoffeeBean | BrewingTool;

export interface BlendItem {
  beanId: string;
  beanName: string;
  ratio: number;
  price: number;
}

export interface CustomBlend {
  id: string;
  name: string;
  items: BlendItem[];
  grindType: string;
  totalPrice: number;
}

export interface CartItem {
  id: string;
  type: "product" | "blend";
  product?: CatalogProduct;
  blend?: CustomBlend;
  quantity: number;
}

export interface Cart {
  userId?: string;
  items: CartItem[];
  subtotal: number;
}

export interface Checkout {
  userId: string;
  cart: Cart;
  deliveryAddress: Address;
  paymentMethod: string;
  loyaltyPointsRedeemed: number;
}

export interface Payment {
  id: string;
  orderId?: string;
  userId: string;
  amount: number;
  method: string;
  status: PaymentStatus;
  createdAt: string;
  reference: string;
}

export interface OrderItem {
  id: string;
  name: string;
  type: "product" | "blend";
  quantity: number;
  price: number;
  details?: string;
}

export interface Delivery {
  id: string;
  orderId: string;
  status: OrderStatus;
  address: Address;
  timeline: { label: OrderStatus; at?: string; done: boolean }[];
}

export interface Order {
  id: string;
  userId: string;
  items: OrderItem[];
  subtotal: number;
  discount: number;
  total: number;
  status: OrderStatus;
  paymentStatus: PaymentStatus;
  deliveryStatus: OrderStatus;
  paymentId?: string;
  createdAt: string;
}

export interface LoyaltyAccount {
  userId: string;
  points: number;
  lifetimePoints: number;
}

export interface RewardTransaction {
  id: string;
  userId: string;
  type: "earn" | "redeem";
  points: number;
  amount: number;
  createdAt: string;
  note: string;
}

export interface Recommendation {
  id: string;
  userId?: string;
  productId: string;
  reason: string;
  score: number;
}
