import { CatalogProduct, CustomerProfile, Order } from "@/types";

export function recommendProducts(products: CatalogProduct[], profile?: CustomerProfile, orders: Order[] = []) {
  const purchasedNames = new Set(orders.flatMap((order) => order.items.map((item) => item.name)));
  return products
    .map((product) => {
      let score = product.popularity;
      if (profile?.favoriteRoastLevel && product.kind === "coffee" && product.roastLevel === profile.favoriteRoastLevel) score += 18;
      if (profile?.favoriteFlavorProfile && product.kind === "coffee" && product.flavorProfiles.includes(profile.favoriteFlavorProfile)) score += 16;
      if (purchasedNames.has(product.name)) score -= 8;
      if (product.newest) score += 7;
      return { product, score, reason: product.kind === "coffee" ? `${product.roastLevel} roast with ${product.flavorProfiles.join(", ")} notes.` : `A strong match for your brewing setup.` };
    })
    .sort((a, b) => b.score - a.score)
    .slice(0, 6);
}
