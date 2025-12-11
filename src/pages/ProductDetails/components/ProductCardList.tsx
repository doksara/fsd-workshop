import { ProductCard } from "@/components/ProductCard";
import { Button } from "@/components/ui/button";
import { useToast } from "@/contexts/ToastContext";
import { type Product, useCartStore } from "@/stores/cartStore";

interface ProductCardListProps {
  title: string;
  products: Product[];
}

export const ProductCardList = ({ title, products }: ProductCardListProps) => {
  const { addToCart } = useCartStore();
  const { addToast } = useToast();

  const handleAddToCart = (product: Product) => {
    addToCart(product);
    addToast({
      title: "Added to cart!",
      description: `${product.name} has been added to your cart.`,
      variant: "success",
    });
  };

  return (
    <div className="min-w-0 flex-1">
      <div className="mb-4">
        <h2 className="font-semibold text-gray-900 text-lg">{title}</h2>
      </div>

      <div
        className="grid gap-6"
        style={{ gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))" }}
      >
        {products.map((product) => (
          <ProductCard key={product.id} product={product}>
            <Button
              className="w-full"
              disabled={product.stock === 0}
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                handleAddToCart(product);
              }}
            >
              {product.stock === 0 ? "Out of Stock" : "Add to Cart"}
            </Button>
          </ProductCard>
        ))}
      </div>
    </div>
  );
};
