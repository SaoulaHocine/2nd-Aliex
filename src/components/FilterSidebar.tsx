import { useState } from 'react';
import { ChevronDown, X } from 'lucide-react';
import { Product } from '../types/product';

export type FilterOptions = {
  priceRange: [number, number];
  categories: string[];
  discount: [number, number];
  rating: number;
  hasPromoCode: boolean;
};

interface FilterSidebarProps {
  products: Product[];
  onFilterChange: (filters: FilterOptions) => void;
  isOpen: boolean;
  onClose: () => void;
}

function detectCategory(description: string): string {
  const text = description.toLowerCase();

  if (text.includes('shirt') || text.includes('tshirt') || text.includes('clothing') || text.includes('clothes')) {
    return 'Clothing';
  }
  if (text.includes('phone') || text.includes('smartphone') || text.includes('mobile')) {
    return 'Electronics';
  }
  if (text.includes('headphone') || text.includes('earphone') || text.includes('speaker') || text.includes('audio')) {
    return 'Audio';
  }
  if (text.includes('figure') || text.includes('toy') || text.includes('doll') || text.includes('action')) {
    return 'Toys & Collectibles';
  }
  if (text.includes('jewelry') || text.includes('necklace') || text.includes('ring') || text.includes('bracelet')) {
    return 'Jewelry';
  }
  if (text.includes('shoe') || text.includes('sneaker') || text.includes('boots')) {
    return 'Footwear';
  }
  if (text.includes('game') || text.includes('gaming') || text.includes('cartridge')) {
    return 'Gaming';
  }
  if (text.includes('home') || text.includes('decoration') || text.includes('decor')) {
    return 'Home & Decor';
  }
  if (text.includes('bag') || text.includes('backpack') || text.includes('pouch')) {
    return 'Bags';
  }

  return 'Other';
}

export function FilterSidebar({ products, onFilterChange, isOpen, onClose }: FilterSidebarProps) {
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 1000]);
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [discountRange, setDiscountRange] = useState<[number, number]>([0, 100]);
  const [minRating, setMinRating] = useState(0);
  const [hasPromoCode, setHasPromoCode] = useState(false);

  const categories = Array.from(
    new Set(products.map(p => detectCategory(p.description)))
  ).sort();

  const maxPrice = Math.max(...products.map(p => p.discount_price));

  const handleApplyFilters = () => {
    onFilterChange({
      priceRange,
      categories: selectedCategories,
      discount: discountRange,
      rating: minRating,
      hasPromoCode,
    });
  };

  const handleReset = () => {
    setPriceRange([0, maxPrice]);
    setSelectedCategories([]);
    setDiscountRange([0, 100]);
    setMinRating(0);
    setHasPromoCode(false);
    onFilterChange({
      priceRange: [0, maxPrice],
      categories: [],
      discount: [0, 100],
      rating: 0,
      hasPromoCode: false,
    });
  };

  return (
    <>
      {isOpen && (
        <div className="fixed inset-0 bg-black/20 z-30 lg:hidden" onClick={onClose} />
      )}

      <aside
        className={`fixed lg:relative left-0 top-0 z-40 h-screen lg:h-auto w-64 bg-white border-r border-gray-200 transform transition-transform duration-300 overflow-y-auto ${
          isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        }`}
      >
        <div className="p-6">
          <div className="flex items-center justify-between mb-6 lg:hidden">
            <h2 className="text-lg font-bold text-gray-900">Filters</h2>
            <button onClick={onClose} className="p-1 hover:bg-gray-100 rounded-lg">
              <X className="w-6 h-6" />
            </button>
          </div>

          <h2 className="text-lg font-bold text-gray-900 mb-6 hidden lg:block">Filters</h2>

          <div className="space-y-6">
            <div>
              <h3 className="font-semibold text-gray-800 mb-3 flex items-center gap-2">
                Price Range
              </h3>
              <div className="space-y-3">
                <div>
                  <label className="text-sm text-gray-600">Min: ${priceRange[0]}</label>
                  <input
                    type="range"
                    min="0"
                    max={maxPrice}
                    value={priceRange[0]}
                    onChange={(e) => {
                      const newMin = Math.min(parseInt(e.target.value), priceRange[1]);
                      setPriceRange([newMin, priceRange[1]]);
                    }}
                    className="w-full"
                  />
                </div>
                <div>
                  <label className="text-sm text-gray-600">Max: ${priceRange[1]}</label>
                  <input
                    type="range"
                    min="0"
                    max={maxPrice}
                    value={priceRange[1]}
                    onChange={(e) => {
                      const newMax = Math.max(parseInt(e.target.value), priceRange[0]);
                      setPriceRange([priceRange[0], newMax]);
                    }}
                    className="w-full"
                  />
                </div>
              </div>
            </div>

            <div className="border-t border-gray-200 pt-6">
              <h3 className="font-semibold text-gray-800 mb-3">Category</h3>
              <div className="space-y-2">
                {categories.map((category) => (
                  <label key={category} className="flex items-center gap-3 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={selectedCategories.includes(category)}
                      onChange={(e) => {
                        if (e.target.checked) {
                          setSelectedCategories([...selectedCategories, category]);
                        } else {
                          setSelectedCategories(selectedCategories.filter(c => c !== category));
                        }
                      }}
                      className="w-4 h-4 text-blue-600 rounded cursor-pointer"
                    />
                    <span className="text-gray-700 text-sm">{category}</span>
                  </label>
                ))}
              </div>
            </div>

            <div className="border-t border-gray-200 pt-6">
              <h3 className="font-semibold text-gray-800 mb-3">Discount Range</h3>
              <div className="space-y-3">
                <div>
                  <label className="text-sm text-gray-600">Min: {discountRange[0]}%</label>
                  <input
                    type="range"
                    min="0"
                    max="100"
                    value={discountRange[0]}
                    onChange={(e) => {
                      const newMin = Math.min(parseInt(e.target.value), discountRange[1]);
                      setDiscountRange([newMin, discountRange[1]]);
                    }}
                    className="w-full"
                  />
                </div>
                <div>
                  <label className="text-sm text-gray-600">Max: {discountRange[1]}%</label>
                  <input
                    type="range"
                    min="0"
                    max="100"
                    value={discountRange[1]}
                    onChange={(e) => {
                      const newMax = Math.max(parseInt(e.target.value), discountRange[0]);
                      setDiscountRange([discountRange[0], newMax]);
                    }}
                    className="w-full"
                  />
                </div>
              </div>
            </div>

            <div className="border-t border-gray-200 pt-6">
              <h3 className="font-semibold text-gray-800 mb-3">Minimum Rating</h3>
              <select
                value={minRating}
                onChange={(e) => setMinRating(parseInt(e.target.value))}
                className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm"
              >
                <option value="0">All Ratings</option>
                <option value="50">50% and above</option>
                <option value="70">70% and above</option>
                <option value="80">80% and above</option>
                <option value="90">90% and above</option>
                <option value="95">95% and above</option>
              </select>
            </div>

            <div className="border-t border-gray-200 pt-6">
              <label className="flex items-center gap-3 cursor-pointer">
                <input
                  type="checkbox"
                  checked={hasPromoCode}
                  onChange={(e) => setHasPromoCode(e.target.checked)}
                  className="w-4 h-4 text-green-600 rounded cursor-pointer"
                />
                <span className="text-gray-700 text-sm font-medium">Has Promo Code</span>
              </label>
            </div>
          </div>

          <div className="mt-8 space-y-3 flex flex-col gap-3">
            <button
              onClick={handleApplyFilters}
              className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2.5 px-4 rounded-lg transition-colors"
            >
              Apply Filters
            </button>
            <button
              onClick={handleReset}
              className="w-full bg-gray-200 hover:bg-gray-300 text-gray-800 font-semibold py-2.5 px-4 rounded-lg transition-colors"
            >
              Reset
            </button>
          </div>
        </div>
      </aside>
    </>
  );
}
