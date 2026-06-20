import React, { useContext, useState } from 'react'
import { ShopContext } from '../context/ShopContext'

const ProductCard = ({ product }) => {
  const { addToCart } = useContext(ShopContext);
  const [added, setAdded] = useState(false);

  const handleAddToCart = () => {
      if(!product) return;
      addToCart(product);
      setAdded(true);
      setTimeout(() => setAdded(false), 2000);
  };
  return (
    <div className="bg-white group flex flex-col h-full border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
        {/* Image Container */}
        <div className="relative aspect-[4/3] sm:aspect-square overflow-hidden bg-[#f4f0ec]">
            <img 
                src={product?.image || 'https://images.unsplash.com/photo-1559525839-b184a4d698c7?q=80&w=800&auto=format&fit=crop'} 
                alt={product?.title || 'Coffee'}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
            />
            {product?.roastLevel && (
                <div className="absolute top-4 left-4 bg-white/80 backdrop-blur-sm text-[10px] uppercase tracking-widest px-3 py-1.5 text-gray-800 font-medium rounded-sm">
                    {product.roastLevel}
                </div>
            )}
        </div>

        {/* Content */}
        <div className="p-6 md:p-8 flex flex-col flex-1">
            <h3 className="font-serif text-[22px] text-[#2c1e16] mb-1">{product?.title || 'Ethiopia Yirgacheffe'}</h3>
            <p className="text-gray-500 text-[14px] mb-8">{product?.flavorNotes || 'Jasmine, Bergamot, Honey'}</p>

            {/* Roast Profile Slider */}
            <div 
                className="mt-auto mb-8" 
                style={{ '--roast-pos': `${product?.roastProfilePosition || 20}%` }}
            >
                <div className="flex justify-between text-[10px] text-gray-400 mb-3 uppercase tracking-widest">
                    <span>Roast Profile</span>
                    <span className="opacity-0 group-hover:opacity-100 transition-opacity duration-700 delay-300">
                        {product?.roastProfileLabel || 'Light'}
                    </span>
                </div>
                <div className="relative w-full h-[1px] bg-gray-200">
                    {/* Active Track */}
                    <div 
                        className="absolute top-0 left-0 h-full bg-[#c48b59] w-0 group-hover:w-[var(--roast-pos)] transition-all duration-1000 ease-out"
                    ></div>
                    {/* Dot */}
                    <div 
                        className="absolute top-1/2 -translate-y-1/2 w-2 h-2 bg-[#2c1e16] rounded-full left-0 group-hover:left-[var(--roast-pos)] transition-all duration-1000 ease-out"
                        style={{ transform: 'translate(-50%, -50%)' }}
                    ></div>
                </div>
            </div>

            {/* Footer */}
            <div className="flex justify-between items-center pt-5 border-t border-gray-100">
                <span className="font-semibold text-[#2c1e16] text-[15px]">${product?.price?.toFixed(2) || '24.00'}</span>
                <button 
                    onClick={handleAddToCart}
                    className="text-[11px] uppercase tracking-widest text-[#2c1e16] hover:text-[#c48b59] transition-colors font-medium flex items-center gap-1"
                >
                    {added ? 'Added!' : <>Add to Bag <span>+</span></>}
                </button>
            </div>
        </div>
    </div>
  )
}

export default ProductCard