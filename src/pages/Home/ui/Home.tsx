import { useState } from "react";
import { Spinner } from "@/shared/ui/spinner";
import { useCartStore } from "@/stores/cartStore";
import { ProductCardList } from "@/widgets/ProductCardList";

import { SearchFilters } from "./SearchFilters";
import { SearchHeader } from "./SearchHeader";
import { useCategories } from "../model/useCategories";
import { useProducts } from "../model/useProducts";

export function Home() {
  const { data: products, isLoading: areProductsLoading } = useProducts();
  const { data: categories, isLoading: areCategoriesLoading } = useCategories();

  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [priceRange, setPriceRange] = useState([0, 200]);

  // Zustand store
  const { getTotalItems } = useCartStore();

  const filteredProducts = products
    ? products.filter((product) => {
        const matchesSearch = product.name
          .toLowerCase()
          .includes(searchTerm.toLowerCase());
        const matchesCategory =
          selectedCategories.length === 0 ||
          selectedCategories.includes(product.category.slug);
        const matchesPrice =
          product.price >= priceRange[0] && product.price <= priceRange[1];

        return matchesSearch && matchesCategory && matchesPrice;
      })
    : [];

  const totalItems = getTotalItems();

  const toggleCategory = (category: string) => {
    setSelectedCategories((prev) =>
      prev.includes(category)
        ? prev.filter((c) => c !== category)
        : [...prev, category]
    );
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Search and Cart Header */}
      <SearchHeader
        searchTerm={searchTerm}
        setSearchTerm={setSearchTerm}
        totalItems={totalItems}
      />

      {/* Main Content */}
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-8 lg:flex-row">
          {/* Left Column - Filters */}
          <div className="w-full flex-shrink-0 lg:w-64">
            {areCategoriesLoading ? (
              <Spinner />
            ) : (
              <SearchFilters
                categories={categories || []}
                priceRange={priceRange}
                selectedCategories={selectedCategories}
                setPriceRange={setPriceRange}
                toggleCategory={toggleCategory}
              />
            )}
          </div>

          {/* Middle Column - Product List */}
          {areProductsLoading ? (
            <Spinner />
          ) : (
            <ProductCardList
              products={filteredProducts}
              title={`Products (${filteredProducts.length})`}
            />
          )}
        </div>
      </div>
    </div>
  );
}
