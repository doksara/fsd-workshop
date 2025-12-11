import { getRouteApi, useNavigate } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { useToast } from "@/contexts/ToastContext";
import { useCartStore } from "@/stores/cartStore";

import { NotFound } from "./components/NotFound";
import { ProductBasicInfo } from "./components/ProductBasicInfo";
import { ProductCardList } from "./components/ProductCardList";
import { ProductColorSelection } from "./components/ProductColorSelection";
import { ProductDescription } from "./components/ProductDescription";
import { ProductDetailsInfo } from "./components/ProductDetailsInfo";
import { ProductFeatures } from "./components/ProductFeatures";
import { ProductImageGallery } from "./components/ProductImageGallery";
import { ProductPrice } from "./components/ProductPrice";
import { ProductQuantityCart } from "./components/ProductQuantityCart";
import { ProductSizeSelection } from "./components/ProductSizeSelection";
import { ProductTags } from "./components/ProductTags";
import { useSimilarProducts } from "./hooks/useSimilarProducts";

export function ProductDetails() {
  const { useLoaderData } = getRouteApi("/_layout/product/$productId");
  const { addToCart } = useCartStore();
  const { addToast } = useToast();

  const product = useLoaderData();
  const { products: similarProducts } = useSimilarProducts(
    product ? product.category.id : undefined
  );
  const navigate = useNavigate();

  const [selectedColor, setSelectedColor] = useState<string | null>(null);
  const [selectedSize, setSelectedSize] = useState<string | null>(null);
  const [quantity, setQuantity] = useState(1);

  if (!product) {
    return <NotFound />;
  }

  const isOutOfStock = product.stock === 0;

  const handleAddToCart = () => {
    addToCart(product);
    addToast({
      title: "Added to cart!",
      description: `${product.name} has been added to your cart.`,
      variant: "success",
    });
    // Reset quantity after adding
    setQuantity(1);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="border-b bg-white shadow-sm">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 items-center justify-between">
            <div className="flex items-center space-x-4">
              <Button
                onClick={() => navigate({ to: "/" })}
                size="icon"
                variant="ghost"
              >
                <ArrowLeft className="h-5 w-5" />
              </Button>
              <h1 className="font-bold text-gray-900 text-xl">
                Product Details
              </h1>
            </div>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-2">
          {/* Image Gallery */}
          <ProductImageGallery
            images={product.images}
            productName={product.name}
          />

          {/* Product Information */}
          <div className="space-y-6">
            {/* Basic Info */}
            <ProductBasicInfo
              brand={product.brand}
              category={product.category}
              name={product.name}
              rating={product.rating}
              reviewCount={product.reviewCount}
              stock={product.stock}
            />

            {/* Price */}
            <ProductPrice
              discount={product.discount ?? undefined}
              originalPrice={product.originalPrice ?? undefined}
              price={product.price}
            />

            {/* Description */}
            <ProductDescription description={product.description} />

            {/* Color Selection */}
            <ProductColorSelection
              colors={product.colors}
              onColorSelect={setSelectedColor}
              selectedColor={selectedColor}
            />

            {/* Size Selection */}
            <ProductSizeSelection
              onSizeSelect={setSelectedSize}
              selectedSize={selectedSize}
              sizes={product.sizes ?? []}
            />

            {/* Quantity and Add to Cart */}
            <ProductQuantityCart
              isOutOfStock={isOutOfStock}
              onAddToCart={handleAddToCart}
              onQuantityChange={setQuantity}
              quantity={quantity}
              stock={product.stock}
            />

            {/* Product Details */}
            <ProductDetailsInfo
              dimensions={product.dimensions}
              material={product.material}
              stock={product.stock}
              warranty={product.warranty}
              weight={product.weight}
            />

            {/* Tags */}
            <ProductTags tags={product.tags} />

            {/* Features */}
            <ProductFeatures />
          </div>
        </div>

        {/* Similar Products */}
        {similarProducts && (
          <ProductCardList
            products={similarProducts}
            title="Similar Products"
          />
        )}
      </div>
    </div>
  );
}
