import { CheckCircle, Package, Shield, Truck } from "lucide-react";

export function ProductFeatures() {
  return (
    <div className="space-y-3">
      <h3 className="font-semibold text-gray-900 text-lg">Features</h3>
      <div className="space-y-2">
        <div className="flex items-center space-x-2">
          <CheckCircle className="h-4 w-4 text-green-500" />
          <span className="text-gray-600 text-sm">
            Free shipping on orders over $50
          </span>
        </div>
        <div className="flex items-center space-x-2">
          <Truck className="h-4 w-4 text-green-500" />
          <span className="text-gray-600 text-sm">
            Fast delivery within 2-3 business days
          </span>
        </div>
        <div className="flex items-center space-x-2">
          <Shield className="h-4 w-4 text-green-500" />
          <span className="text-gray-600 text-sm">30-day return policy</span>
        </div>
        <div className="flex items-center space-x-2">
          <Package className="h-4 w-4 text-green-500" />
          <span className="text-gray-600 text-sm">Secure packaging</span>
        </div>
      </div>
    </div>
  );
}
