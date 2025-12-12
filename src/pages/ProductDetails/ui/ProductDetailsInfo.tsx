interface ProductDetailsInfoProps {
  weight?: string;
  dimensions?: string;
  material?: string;
  warranty?: string;
  stock: number;
}

export function ProductDetailsInfo({
  weight,
  dimensions,
  material,
  warranty,
  stock,
}: ProductDetailsInfoProps) {
  return (
    <div className="space-y-4 border-t pt-6">
      <h3 className="font-semibold text-gray-900 text-lg">Product Details</h3>

      <div className="grid grid-cols-1 gap-4 text-sm sm:grid-cols-2">
        {weight && (
          <div>
            <span className="font-medium text-gray-700">Weight:</span>
            <span className="ml-2 text-gray-600">{weight}</span>
          </div>
        )}
        {dimensions && (
          <div>
            <span className="font-medium text-gray-700">Dimensions:</span>
            <span className="ml-2 text-gray-600">{dimensions}</span>
          </div>
        )}
        {material && (
          <div>
            <span className="font-medium text-gray-700">Material:</span>
            <span className="ml-2 text-gray-600">{material}</span>
          </div>
        )}
        {warranty && (
          <div>
            <span className="font-medium text-gray-700">Warranty:</span>
            <span className="ml-2 text-gray-600">{warranty}</span>
          </div>
        )}
        <div>
          <span className="font-medium text-gray-700">Stock:</span>
          <span className="ml-2 text-gray-600">{stock} available</span>
        </div>
      </div>
    </div>
  );
}
