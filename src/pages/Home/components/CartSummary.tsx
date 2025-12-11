import { Link } from "@tanstack/react-router";
import { X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useToast } from "@/contexts/ToastContext";
import { CartListItem } from "@/pages/Checkout/components/CartListItem";
import { type Product, useCartStore } from "@/stores/cartStore";

export const CartSummary = () => {
  const { cart, removeFromCart, getTotalPrice } = useCartStore();
  const { addToast } = useToast();

  const handleRemoveFromCart = (product: Product) => {
    removeFromCart(product.id);
    addToast({
      title: "Removed from cart!",
      description: `${product.name} has been removed from your cart.`,
      variant: "info",
    });
  };

  const totalPrice = getTotalPrice();

  return (
    <div className="w-full flex-shrink-0 lg:w-80" style={{ minWidth: "360px" }}>
      <div className="rounded-lg bg-white p-6 shadow-sm">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="font-semibold text-gray-900 text-lg">Cart Summary</h2>
        </div>

        {cart.length === 0 ? (
          <p className="text-gray-500 text-sm">Your cart is empty</p>
        ) : (
          <div className="space-y-4">
            {cart.map((item) => (
              <CartListItem item={item} key={item.product.id}>
                <div className="flex items-center space-x-1">
                  <Button
                    className="ml-2 text-red-500 hover:text-red-700"
                    onClick={() => handleRemoveFromCart(item.product)}
                    size="icon"
                    variant="ghost"
                  >
                    <X className="h-4 w-4" />
                  </Button>
                </div>
              </CartListItem>
            ))}

            <div className="border-t pt-4">
              <div className="flex items-center justify-between">
                <span className="font-semibold text-gray-900 text-lg">
                  Total:
                </span>
                <span className="font-semibold text-gray-900 text-lg">
                  ${totalPrice.toFixed(2)}
                </span>
              </div>
              <Link to="/checkout">
                <Button className="mt-4 w-full" variant="default">
                  Checkout
                </Button>
              </Link>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
