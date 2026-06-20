import React, { useState, useContext, useMemo } from 'react'
import { FiChevronDown } from 'react-icons/fi'
import ProductCard from '../components/ProductCard'
import FilterSidebar from '../components/FilterSidebar'
import { ShopContext } from '../context/ShopContext'

const Shop = () => {
  const { products } = useContext(ShopContext);
  const [filters, setFilters] = useState({
      'Roast Level': [],
      'Origin': [],
      'Flavor Notes': []
  });

  const handleFilterChange = (category, option) => {
      setFilters(prev => {
          const currentCategory = prev[category];
          if (currentCategory.includes(option)) {
              return { ...prev, [category]: currentCategory.filter(item => item !== option) };
          } else {
              return { ...prev, [category]: [...currentCategory, option] };
          }
      });
  };

  const filteredProducts = useMemo(() => {
      return products.filter(product => {
          const matchRoast = filters['Roast Level'].length === 0 || filters['Roast Level'].includes(product.roastLevel);
          const matchOrigin = filters['Origin'].length === 0 || filters['Origin'].includes(product.origin);
          const matchFlavor = filters['Flavor Notes'].length === 0 || filters['Flavor Notes'].includes(product.flavorCategory);
          return matchRoast && matchOrigin && matchFlavor;
      });
  }, [products, filters]);

  return (
    <div className="w-full max-w-[1300px] mx-auto px-6 py-12 md:py-20 min-h-screen">
        
        {/* Header Area */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-16 pb-10 border-b border-gray-200">
            <div>
                <h1 className="font-serif text-[48px] md:text-[64px] text-[#2c1e16] mb-3 leading-none">Shop</h1>
                <p className="text-gray-500 text-[15px]">Discover our meticulously crafted single-origin and blended roasts.</p>
            </div>
            
            <div className="flex items-center gap-4 mt-8 md:mt-0 text-[12px] uppercase tracking-widest text-gray-500 font-medium">
                <span>Sort By:</span>
                <button className="flex items-center gap-2 text-[#2c1e16] hover:text-[#c48b59] transition-colors">
                    Newest <FiChevronDown size={16} />
                </button>
            </div>
        </div>

        {/* Main Content Area */}
        <div className="flex flex-col md:flex-row gap-12 lg:gap-20">
            
            {/* Sidebar */}
            <FilterSidebar filters={filters} onFilterChange={handleFilterChange} />

            {/* Product Grid */}
            <div className="flex-1">
                {filteredProducts.length === 0 ? (
                    <div className="py-20 text-center text-gray-500">
                        No coffees match your selected filters. Try removing some.
                    </div>
                ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                        {filteredProducts.map((product) => (
                            <ProductCard key={product.id} product={product} />
                        ))}
                    </div>
                )}
            </div>

        </div>

    </div>
  )
}

export default Shop