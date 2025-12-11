import { Badge } from "@/components/ui/badge";

interface ProductPriceProps {
  price: number;
  originalPrice?: number | null;
  discount?: number | null;
}

export function ProductPrice({
  price,
  originalPrice,
  discount,
}: ProductPriceProps) {
  return (
    <div className="space-y-2">
      <div className="flex items-center space-x-3">
        <span className="font-bold text-3xl text-gray-900">${price}</span>
        {originalPrice && (
          <>
            <span className="text-gray-500 text-xl line-through">
              ${originalPrice}
            </span>
            <Badge className="text-sm" variant="destructive">
              Save {discount}%
            </Badge>
          </>
        )}
      </div>
      {originalPrice && (
        <p className="text-gray-600 text-sm">
          You save ${(originalPrice - price).toFixed(2)}
        </p>
      )}
    </div>
  );
}
