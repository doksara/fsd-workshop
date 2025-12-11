import { Minus, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";

interface ProductQuantityCartProps {
  quantity: number;
  stock: number;
  isOutOfStock: boolean;
  onQuantityChange: (quantity: number) => void;
  onAddToCart: () => void;
}

export function ProductQuantityCart({
  quantity,
  stock,
  isOutOfStock,
  onQuantityChange,
  onAddToCart,
}: ProductQuantityCartProps) {
  return (
    <div className="space-y-4">
      <div>
        <h3 className="mb-3 font-semibold text-gray-900 text-lg">Quantity</h3>
        <div className="flex items-center space-x-3">
          <Button
            disabled={quantity <= 1}
            onClick={() => onQuantityChange(Math.max(1, quantity - 1))}
            size="icon"
            variant="outline"
          >
            <Minus className="h-4 w-4" />
          </Button>
          <span className="w-12 text-center font-medium text-lg">
            {quantity}
          </span>
          <Button
            disabled={quantity >= stock}
            onClick={() => onQuantityChange(Math.min(stock, quantity + 1))}
            size="icon"
            variant="outline"
          >
            <Plus className="h-4 w-4" />
          </Button>
        </div>
      </div>

      <Button
        className="w-full py-3 text-lg"
        disabled={isOutOfStock}
        onClick={onAddToCart}
        size="lg"
      >
        {isOutOfStock ? "Out of Stock" : "Add to Cart"}
      </Button>
    </div>
  );
}
