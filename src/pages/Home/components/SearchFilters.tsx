import { Checkbox } from "@/components/ui/checkbox";
import { Slider } from "@/components/ui/slider";
import type { Category } from "@/types";

interface SearchFiltersProps {
  categories: Category[];
  selectedCategories: string[];
  toggleCategory: (category: string) => void;
  priceRange: number[];
  setPriceRange: (priceRange: number[]) => void;
}

export const SearchFilters = ({
  categories,
  selectedCategories,
  toggleCategory,
  priceRange,
  setPriceRange,
}: SearchFiltersProps) => {
  return (
    <div className="rounded-lg bg-white p-6 shadow-sm">
      <h2 className="mb-4 font-semibold text-gray-900 text-lg">Filters</h2>

      {/* Category Filter */}
      <div className="mb-6">
        <h3 className="mb-3 font-medium text-gray-700 text-sm">Category</h3>
        <div className="space-y-2">
          {categories.map((category) => (
            <label
              className="flex items-center space-x-2"
              htmlFor={category.slug}
              key={category.slug}
            >
              <Checkbox
                checked={selectedCategories.includes(category.slug)}
                name={category.slug}
                onCheckedChange={() => toggleCategory(category.slug)}
              />
              <span className="text-gray-700 text-sm">{category.name}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Price Range Filter */}
      <div>
        <h3 className="mb-3 font-medium text-gray-700 text-sm">Price Range</h3>
        <div className="space-y-2">
          <Slider
            className="w-full"
            max={200}
            min={0}
            onValueChange={(value) => setPriceRange([priceRange[0], value[0]])}
            value={[priceRange[1]]}
          />
          <div className="flex justify-between text-gray-600 text-sm">
            <span>${priceRange[0]}</span>
            <span>${priceRange[1]}</span>
          </div>
        </div>
      </div>
    </div>
  );
};
