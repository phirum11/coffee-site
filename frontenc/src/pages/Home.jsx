import React from 'react'
import { FiArrowLeft, FiArrowRight, FiHeart, FiTarget } from 'react-icons/fi'
import ProductCard from '../components/ProductCard'
import image from '../assets/image.png'

import { products } from '../assets/data/products'

const roasterImage = 'https://images.unsplash.com/photo-1611162616475-46b635cb6868?q=80&w=1000&auto=format&fit=crop'

const newArrivals = products.slice(0, 3);

const Home = () => {
  return (
    <div className="w-full">
       {/* Hero Section */}
       <div className='max-w-[1400px] mx-auto md:px-6 mb-24 mt-4'>
        <div
          className="bg-cover bg-center bg-no-repeat h-[550px] md:h-[650px] w-full flex items-center px-6 md:px-20 md:rounded-[4px] overflow-hidden"
          style={{ backgroundImage: `url(${image})` }}>
            
            <div className='bg-[#e4ddd5]/95 backdrop-blur-md shadow-lg flex flex-col justify-center w-full md:w-[500px] p-10 md:p-14 rounded-sm'>
               <h1 className='font-serif text-[42px] md:text-[54px] leading-[1.05] text-[#2c1e16] mb-6'>
                 Crafted for the<br/>Discerning Palate.
               </h1>
               <p className='text-[#4a3325] text-[15px] leading-relaxed mb-10'>
                 Experience the quiet luxury of our artisanal roast. Sourced with intention, roasted with precision, brewed for the perfect moment.
               </p>
               <div className="flex flex-col sm:flex-row gap-4">
                 <button className="bg-[#2c1e16] text-white text-[12px] uppercase tracking-widest font-medium py-4 px-8 hover:bg-[#c48b59] transition-colors">
                    Shop Collection
                 </button>
                 <button className="border border-[#2c1e16] text-[#2c1e16] text-[12px] uppercase tracking-widest font-medium py-4 px-8 hover:bg-[#2c1e16] hover:text-white transition-colors">
                    Explore Origin
                 </button>
               </div>
            </div>

        </div>
       </div>

       {/* New Arrivals Section */}
       <div className="max-w-[1300px] mx-auto px-6 mb-32">
           <div className="flex justify-between items-end mb-10 border-b border-gray-200 pb-6">
               <div>
                   <h2 className="font-serif text-[36px] text-[#2c1e16] mb-2">New Arrivals</h2>
                   <p className="text-gray-500 text-[15px]">The latest single-origin selections.</p>
               </div>
               <div className="flex gap-3">
                   <button className="w-12 h-12 flex items-center justify-center border border-gray-200 text-gray-600 hover:border-[#2c1e16] hover:text-[#2c1e16] transition-colors">
                       <FiArrowLeft size={20} />
                   </button>
                   <button className="w-12 h-12 flex items-center justify-center border border-gray-200 text-gray-600 hover:border-[#2c1e16] hover:text-[#2c1e16] transition-colors">
                       <FiArrowRight size={20} />
                   </button>
               </div>
           </div>

           <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
               {newArrivals.map((product, index) => (
                   <ProductCard key={index} product={product} />
               ))}
           </div>
       </div>

       {/* The Art of the Roast Section */}
       <div className="w-full bg-[#fcfbf9] py-24 md:py-32 border-t border-gray-200">
           <div className="max-w-[1300px] mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
               
               {/* Left Content */}
               <div className="pr-0 md:pr-20">
                   <h2 className="font-serif text-[42px] md:text-[56px] text-[#2c1e16] mb-8 leading-[1.05]">The Art of the Roast.</h2>
                   <p className="text-gray-600 text-[16px] leading-relaxed mb-12">
                       We believe roasting is a careful dialogue between science and intuition. Every batch is treated with reverence, slowly coaxing out the intrinsic flavors locked within each bean. We don't rush. We craft.
                   </p>

                   <div className="space-y-8 mb-12">
                       <div className="flex gap-5">
                           <div className="mt-1 text-[#2c1e16]"><FiHeart size={22}/></div>
                           <div>
                               <h4 className="font-medium text-[#2c1e16] uppercase tracking-widest text-[12px] mb-2">Sourced Responsibly</h4>
                               <p className="text-gray-500 text-[14px] leading-relaxed">Direct relationships with small-lot farmers.</p>
                           </div>
                       </div>
                       <div className="flex gap-5">
                           <div className="mt-1 text-[#2c1e16]"><FiTarget size={22}/></div>
                           <div>
                               <h4 className="font-medium text-[#2c1e16] uppercase tracking-widest text-[12px] mb-2">Precision Roasted</h4>
                               <p className="text-gray-500 text-[14px] leading-relaxed">Small batches, meticulously monitored.</p>
                           </div>
                       </div>
                   </div>

                   <button className="flex items-center gap-3 text-[12px] uppercase tracking-widest text-[#2c1e16] font-medium hover:text-[#c48b59] transition-colors border-b border-[#2c1e16] hover:border-[#c48b59] pb-1 w-max">
                       Read Our Story <FiArrowRight size={16} />
                   </button>
               </div>

               {/* Right Image */}
               <div className="h-[500px] md:h-[700px] w-full shadow-xl">
                   <img src={roasterImage} alt="Coffee Roaster" className="w-full h-full object-cover" />
               </div>

           </div>
       </div>

    </div>
  )
}

export default Home