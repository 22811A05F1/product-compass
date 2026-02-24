import { useProducts } from "@/contexts/ProductContext";
import { ProductCard } from "@/components/ProductCard";
import { SearchBar } from "@/components/SearchBar";
import { RefreshCw, PackageX } from "lucide-react";

export function FeedView() {
  const { filteredProducts, loading, error, retry, searchQuery } = useProducts();

  return (
    <div className="space-y-4">
      <SearchBar />

      {loading && (
        <div className="flex flex-col items-center justify-center py-20 gap-3">
          <RefreshCw className="w-6 h-6 text-primary animate-spin" />
          <p className="text-sm text-muted-foreground">Loading products...</p>
        </div>
      )}

      {error && (
        <div className="flex flex-col items-center justify-center py-20 gap-4">
          <p className="text-sm text-destructive">{error}</p>
          <button
            onClick={retry}
            className="px-4 py-2 rounded-lg bg-primary text-primary-foreground text-sm font-medium hover:opacity-90 transition-opacity"
          >
            Retry
          </button>
        </div>
      )}

      {!loading && !error && filteredProducts.length === 0 && (
        <div className="flex flex-col items-center justify-center py-20 gap-3">
          <PackageX className="w-8 h-8 text-muted-foreground" />
          <p className="text-sm text-muted-foreground">
            {searchQuery ? "No products match your search" : "No products available"}
          </p>
        </div>
      )}

      {!loading && !error && (
        <div className="grid grid-cols-2 gap-3">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
}
