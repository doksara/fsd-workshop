import { Star } from "lucide-react";
import { CategoryBadge } from "@/components/CategoryBadge";
import { Badge } from "@/components/ui/badge";

interface ProductBasicInfoProps {
  category: { name: string; slug?: string };
  name: string;
  brand: string;
  rating: number;
  reviewCount: number;
  stock: number;
}

export function ProductBasicInfo({
  category,
  name,
  brand,
  rating,
  reviewCount,
  stock,
}: ProductBasicInfoProps) {
  const isLowStock = stock <= 5;
  const isOutOfStock = stock === 0;

  return (
    <div>
      <div className="mb-2 flex items-center space-x-2">
        <CategoryBadge name={category.name} slug={category.slug} />
        {isLowStock && !isOutOfStock && (
          <Badge variant="secondary">Only {stock} left</Badge>
        )}
        {isOutOfStock && <Badge variant="destructive">Out of Stock</Badge>}
      </div>

      <h1 className="mb-2 font-bold text-3xl text-gray-900">{name}</h1>
      <p className="mb-4 text-gray-600 text-lg">{brand}</p>

      {/* Rating */}
      <div className="mb-4 flex items-center space-x-2">
        <div className="flex items-center">
          {[...new Array(5)].map((_, i) => (
            <Star
              className={`h-4 w-4 ${
                i < Math.floor(rating)
                  ? "fill-current text-yellow-400"
                  : "text-gray-300"
              }`}
              key={i}
            />
          ))}
        </div>
        <span className="text-gray-600 text-sm">
          {rating} ({reviewCount} reviews)
        </span>
      </div>
    </div>
  );
}
