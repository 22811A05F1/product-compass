import { useProducts } from "@/contexts/ProductContext";
import { usePreferences } from "@/contexts/PreferenceContext";
import { ProductCard } from "@/components/ProductCard";
import { Heart } from "lucide-react";

export function LikedView() {
  const { products, loading } = useProducts();
  const { likedIds } = usePreferences();

  const likedProducts = products.filter((p) => likedIds.has(p.id));

  if (loading) {
    return (
      <div className="flex items-center justify-center py-20">
        <p className="text-sm text-muted-foreground">Loading...</p>
      </div>
    );
  }

  if (likedProducts.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-20 gap-3">
        <Heart className="w-8 h-8 text-muted-foreground" />
        <p className="text-sm text-muted-foreground">No liked products yet</p>
        <p className="text-xs text-muted-foreground">Like products from the feed to see them here</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-2 gap-3">
      {likedProducts.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
}
