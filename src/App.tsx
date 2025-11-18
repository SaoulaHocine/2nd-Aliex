import { useState, useMemo } from 'react';
import { Menu } from 'lucide-react';
import { Header } from './components/Header';
import { ProductCard } from './components/ProductCard';
import { ProductFilters, SortOption } from './components/ProductFilters';
import { FilterSidebar, FilterOptions } from './components/FilterSidebar';
import { useProducts } from './hooks/useProducts';
import { Loader2, AlertCircle } from 'lucide-react';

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

function App() {
  const { products, loading, error } = useProducts();
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<SortOption>('discount');
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [activeFilters, setActiveFilters] = useState<FilterOptions>({
    priceRange: [0, 1000],
    categories: [],
    discount: [0, 100],
    rating: 0,
    hasPromoCode: false,
  });

  const filteredAndSortedProducts = useMemo(() => {
    let filtered = products;

    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter((product) =>
        product.description.toLowerCase().includes(query)
      );
    }

    filtered = filtered.filter((product) => {
      if (product.discount_price < activeFilters.priceRange[0] || product.discount_price > activeFilters.priceRange[1]) {
        return false;
      }

      if (product.discount_percentage < activeFilters.discount[0] || product.discount_percentage > activeFilters.discount[1]) {
        return false;
      }

      if (product.positive_feedback < activeFilters.rating) {
        return false;
      }

      if (activeFilters.categories.length > 0) {
        const category = detectCategory(product.description);
        if (!activeFilters.categories.includes(category)) {
          return false;
        }
      }

      if (activeFilters.hasPromoCode && (!product.code_name || !product.code_end_time || new Date(product.code_end_time) <= new Date())) {
        return false;
      }

      return true;
    });

    const sorted = [...filtered].sort((a, b) => {
      switch (sortBy) {
        case 'discount':
          return b.discount_percentage - a.discount_percentage;
        case 'sales':
          return b.sales_180_day - a.sales_180_day;
        case 'price-low':
          return a.discount_price - b.discount_price;
        case 'price-high':
          return b.discount_price - a.discount_price;
        case 'rating':
          return b.positive_feedback - a.positive_feedback;
        default:
          return 0;
      }
    });

    return sorted;
  }, [products, searchQuery, sortBy, activeFilters]);

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
        <Header />
        <div className="container mx-auto px-4 py-16 flex items-center justify-center">
          <div className="text-center">
            <Loader2 className="w-12 h-12 text-blue-600 animate-spin mx-auto mb-4" />
            <p className="text-gray-600 text-lg">Loading amazing deals...</p>
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
        <Header />
        <div className="container mx-auto px-4 py-16 flex items-center justify-center">
          <div className="bg-red-50 border border-red-200 rounded-xl p-6 max-w-md text-center">
            <AlertCircle className="w-12 h-12 text-red-600 mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-red-900 mb-2">Error Loading Products</h3>
            <p className="text-red-700">{error}</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      <Header />

      <div className="flex">
        <FilterSidebar
          products={products}
          onFilterChange={setActiveFilters}
          isOpen={sidebarOpen}
          onClose={() => setSidebarOpen(false)}
        />

        <main className="flex-1 px-4 lg:px-8 py-8">
          <div className="mb-6 flex items-center justify-between lg:hidden">
            <div>
              <h2 className="text-2xl font-bold text-gray-900">Hot Deals</h2>
              <p className="text-gray-600 text-sm">Discover exclusive discounts</p>
            </div>
            <button
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="p-2 hover:bg-gray-200 rounded-lg"
            >
              <Menu className="w-6 h-6" />
            </button>
          </div>

          <div className="mb-8 hidden lg:block">
            <h2 className="text-3xl font-bold text-gray-900 mb-2">Hot Deals</h2>
            <p className="text-gray-600">Discover exclusive discounts on trending products</p>
          </div>

          <ProductFilters
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
            sortBy={sortBy}
            onSortChange={setSortBy}
            totalProducts={filteredAndSortedProducts.length}
          />

          {filteredAndSortedProducts.length === 0 ? (
            <div className="text-center py-16">
              <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-12 max-w-md mx-auto">
                <p className="text-gray-500 text-lg mb-2">No products found</p>
                <p className="text-gray-400 text-sm">Try adjusting your search or filters</p>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {filteredAndSortedProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </main>
      </div>

      <footer className="bg-white border-t border-gray-200 mt-16">
        <div className="container mx-auto px-4 py-8 text-center text-gray-600">
          <p className="text-sm">Affiliate disclosure: We may earn commissions from qualifying purchases</p>
        </div>
      </footer>
    </div>
  );
}

export default App;
