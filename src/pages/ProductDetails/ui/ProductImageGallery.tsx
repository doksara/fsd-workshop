import { useState } from "react";

interface ProductImageGalleryProps {
  images: string[];
  productName: string;
}

export function ProductImageGallery({
  images,
  productName,
}: ProductImageGalleryProps) {
  const [selectedImage, setSelectedImage] = useState(0);

  return (
    <div className="space-y-4">
      {/* Main Image */}
      <div className="aspect-square overflow-hidden rounded-lg bg-white">
        <img
          alt={productName}
          className="h-full w-full object-cover"
          src={images[selectedImage]}
        />
      </div>

      {/* Thumbnail Gallery */}
      <div className="grid grid-cols-4 gap-2">
        {images.map((image, index) => (
          <button
            className={`aspect-square overflow-hidden rounded-lg border-2 transition-colors ${
              selectedImage === index
                ? "border-blue-500"
                : "border-gray-200 hover:border-gray-300"
            }`}
            key={index}
            onClick={() => setSelectedImage(index)}
            type="button"
          >
            <img
              alt={`${productName} view ${index + 1}`}
              className="h-full w-full object-cover"
              src={image}
            />
          </button>
        ))}
      </div>
    </div>
  );
}
