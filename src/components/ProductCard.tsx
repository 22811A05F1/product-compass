import { Product } from "@/types/product";
import { usePreferences } from "@/contexts/PreferenceContext";
import { useHistory } from "@/contexts/HistoryContext";
import { ThumbsUp, ThumbsDown, ExternalLink, Star } from "lucide-react";

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const { isLiked, isDisliked, toggleLike, toggleDislike } = usePreferences();
  const { addEntry } = useHistory();
  const liked = isLiked(product.id);
  const disliked = isDisliked(product.id);

  const handleOpenProduct = () => {
    addEntry({
      title: product.title,
      url: `https://fakestoreapi.com/products/${product.id}`,
      productId: product.id,
    });
    window.open(`https://fakestoreapi.com/products/${product.id}`, "_blank");
  };

  return (
    <div className="group rounded-xl border border-border bg-card card-shadow hover:card-shadow-hover transition-all duration-300 overflow-hidden flex flex-col">
      <div className="relative bg-muted p-6 flex items-center justify-center h-52 overflow-hidden">
        <img
          src={product.image}
          alt={product.title}
          className="max-h-full max-w-full object-contain transition-transform duration-300 group-hover:scale-105"
          loading="lazy"
        />
        <span className="absolute top-3 left-3 text-xs font-medium bg-accent text-accent-foreground px-2.5 py-1 rounded-full">
          {product.category}
        </span>
      </div>

      <div className="p-4 flex flex-col flex-1 gap-3">
        <h3 className="font-semibold text-card-foreground text-sm leading-snug line-clamp-2 min-h-[2.5rem]">
          {product.title}
        </h3>

        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1 text-primary">
            <Star className="w-3.5 h-3.5 fill-current" />
            <span className="text-xs font-medium">{product.rating.rate}</span>
          </div>
          <span className="text-xs text-muted-foreground">({product.rating.count})</span>
        </div>

        <div className="mt-auto flex items-center justify-between pt-2 border-t border-border">
          <span className="text-lg font-bold text-foreground">${product.price.toFixed(2)}</span>

          <div className="flex items-center gap-1">
            <button
              onClick={() => toggleLike(product.id)}
              className={`p-2 rounded-lg transition-colors ${
                liked
                  ? "bg-success/15 text-success"
                  : "text-muted-foreground hover:bg-muted hover:text-foreground"
              }`}
              aria-label="Like"
            >
              <ThumbsUp className="w-4 h-4" />
            </button>
            <button
              onClick={() => toggleDislike(product.id)}
              className={`p-2 rounded-lg transition-colors ${
                disliked
                  ? "bg-destructive/15 text-destructive"
                  : "text-muted-foreground hover:bg-muted hover:text-foreground"
              }`}
              aria-label="Dislike"
            >
              <ThumbsDown className="w-4 h-4" />
            </button>
            <button
              onClick={handleOpenProduct}
              className="p-2 rounded-lg text-muted-foreground hover:bg-primary/10 hover:text-primary transition-colors"
              aria-label="Open product"
            >
              <ExternalLink className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
