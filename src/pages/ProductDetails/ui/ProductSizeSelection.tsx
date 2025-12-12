interface ProductSizeSelectionProps {
  sizes: string[] | undefined;
  selectedSize: string | null;
  onSizeSelect: (size: string) => void;
}

export function ProductSizeSelection({
  sizes,
  selectedSize,
  onSizeSelect,
}: ProductSizeSelectionProps) {
  if (!sizes || sizes.length === 0) {
    return null;
  }

  return (
    <div>
      <h3 className="mb-3 font-semibold text-gray-900 text-lg">Size</h3>
      <div className="flex flex-wrap gap-2">
        {sizes.map((size) => (
          <button
            className={`rounded-lg border px-4 py-2 transition-colors ${
              selectedSize === size
                ? "border-blue-500 bg-blue-50 text-blue-700"
                : "border-gray-300 hover:border-gray-400"
            }`}
            key={size}
            onClick={() => onSizeSelect(size)}
            type="button"
          >
            {size}
          </button>
        ))}
      </div>
    </div>
  );
}
