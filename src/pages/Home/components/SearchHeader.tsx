import { Search, ShoppingCart } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

import { CartSummary } from "./CartSummary";

interface SearchHeaderProps {
  searchTerm: string;
  setSearchTerm: (searchTerm: string) => void;
  totalItems: number;
}

export const SearchHeader = ({
  searchTerm,
  setSearchTerm,
  totalItems,
}: SearchHeaderProps) => {
  const [isCartOpen, setIsCartOpen] = useState(false);
  const toggleCart = () => {
    setIsCartOpen((v) => !v);
  };

  return (
    <div className="border-b bg-white shadow-sm">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          {/* Search */}
          <div className="mx-8 max-w-lg flex-1">
            <div className="relative">
              <Search className="-translate-y-1/2 absolute top-1/2 left-3 h-4 w-4 transform text-gray-400" />
              <Input
                className="pl-10"
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search products..."
                type="text"
                value={searchTerm}
              />
            </div>
          </div>

          {/* Cart */}
          <div className="relative flex items-center space-x-4">
            <Button
              className="relative"
              onClick={toggleCart}
              size="icon"
              variant="ghost"
            >
              <ShoppingCart className="h-6 w-6 text-gray-600" />
              {totalItems > 0 && (
                <span className="-top-1 -right-1 absolute flex h-5 w-5 items-center justify-center rounded-full bg-red-500 text-white text-xs">
                  {totalItems}
                </span>
              )}
            </Button>

            {isCartOpen && (
              <div className="absolute top-full right-0 z-50 mt-2">
                <CartSummary />
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
