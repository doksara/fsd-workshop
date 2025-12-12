import type { CartItem } from "@/stores/cartStore";

interface CartListItemProps {
  item: CartItem;
}

export function CartListItem({
  item,
  children,
}: React.PropsWithChildren<CartListItemProps>) {
  return (
    <div className="flex items-center space-x-3" key={item.product.id}>
      <img
        alt={item.product.name}
        className="h-12 w-12 rounded object-cover"
        src={item.product.image}
      />
      <div className="min-w-0 flex-1">
        <p className="truncate font-medium text-gray-900 text-sm">
          {item.product.name}
        </p>
        <p className="text-gray-500 text-sm">
          ${item.product.price} × {item.quantity}
        </p>
      </div>
      <span className="font-medium text-gray-900 text-sm">
        ${(item.product.price * item.quantity).toFixed(2)}
      </span>

      {children}
    </div>
  );
}
