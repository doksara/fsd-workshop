import { Link } from "@tanstack/react-router";
import { Star } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardFooter, CardTitle } from "@/components/ui/card";
import type { Product } from "@/stores/cartStore";

import { CategoryBadge } from "./CategoryBadge";

interface ProductCardProps {
  product: Product;
}

export function ProductCard({
  product,
  children,
}: React.PropsWithChildren<ProductCardProps>) {
  const isOutOfStock = product.stock === 0;

  return (
    <Link
      params={{ productId: product.id.toString() }}
      to="/product/$productId"
    >
      <Card className="group cursor-pointer overflow-hidden py-0 transition-shadow hover:shadow-md">
        <div className="relative aspect-square overflow-hidden">
          <img
            alt={product.name}
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
            src={product.image}
          />
          {isOutOfStock && (
            <div className="absolute inset-0 flex items-center justify-center bg-black bg-opacity-50">
              <Badge className="text-sm" variant="destructive">
                Out of Stock
              </Badge>
            </div>
          )}
        </div>
        <CardContent className="p-4">
          <div className="mb-2">
            <div className="mb-2">
              <CategoryBadge
                name={product.category.name}
                slug={product.category.slug}
              />
            </div>
            <CardTitle className="mb-1 text-base transition-colors group-hover:text-blue-600">
              {product.name}
            </CardTitle>
            <p className="mb-2 text-gray-600 text-sm">{product.brand}</p>
          </div>

          {/* Rating */}
          <div className="mb-2 flex items-center space-x-1">
            <div className="flex items-center">
              {[...new Array(5)].map((_, i) => (
                <Star
                  className={`h-3 w-3 ${
                    i < Math.floor(product.rating)
                      ? "fill-current text-yellow-400"
                      : "text-gray-300"
                  }`}
                  key={i}
                />
              ))}
            </div>
            <span className="text-gray-500 text-xs">
              ({product.reviewCount})
            </span>
          </div>

          {/* Price */}
          <div className="mb-3 flex items-center space-x-2">
            <span className="font-semibold text-gray-900 text-lg">
              ${product.price}
            </span>
            {product.originalPrice && (
              <>
                <span className="text-gray-500 text-sm line-through">
                  ${product.originalPrice}
                </span>
                <Badge className="text-xs" variant="destructive">
                  -{product.discount}%
                </Badge>
              </>
            )}
          </div>
        </CardContent>
        <CardFooter className="p-4 pt-0">{children}</CardFooter>
      </Card>
    </Link>
  );
}
