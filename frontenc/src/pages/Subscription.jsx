import React from 'react';

const Subscription = () => {
    return (
        <div className="w-full max-w-[1300px] mx-auto px-6 py-20 min-h-[60vh] flex flex-col justify-center items-center text-center">
            <h1 className="font-serif text-[48px] md:text-[64px] text-[#2c1e16] mb-6">Luxe Subscription</h1>
            <p className="text-gray-600 max-w-2xl leading-relaxed text-[16px] mb-10">
                Never run out of your favorite roast. Subscribe to receive freshly roasted coffee delivered directly to your door on your schedule. Experience the convenience of exceptional coffee, always.
            </p>
            <button className="bg-[#2c1e16] text-white text-[13px] uppercase tracking-widest font-medium py-4 px-10 hover:bg-[#c48b59] transition-colors">
                Subscribe Now
            </button>
        </div>
    );
};

export default Subscription;
