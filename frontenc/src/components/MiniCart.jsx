import React, { useContext, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FiX, FiMinus, FiPlus } from 'react-icons/fi';
import { ShopContext } from '../context/ShopContext';

const MiniCart = () => {
    const { isCartOpen, setIsCartOpen, cartItems, updateQuantity, removeFromCart, cartTotal } = useContext(ShopContext);

    // Lock body scroll when cart is open
    useEffect(() => {
        if (isCartOpen) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = 'unset';
        }
        return () => {
            document.body.style.overflow = 'unset';
        };
    }, [isCartOpen]);

    if (!isCartOpen) return null;

    return (
        <>
            {/* Backdrop */}
            <div 
                className="fixed inset-0 bg-black/30 z-[100] backdrop-blur-sm transition-opacity"
                onClick={() => setIsCartOpen(false)}
            />
            
            {/* Drawer */}
            <div className="fixed top-0 right-0 h-screen w-full md:w-[400px] bg-white z-[110] shadow-2xl flex flex-col transform transition-transform duration-300">
                
                {/* Header */}
                <div className="flex items-center justify-between p-6 border-b border-gray-100">
                    <h2 className="font-serif text-[24px] text-[#2c1e16]">Your Cart</h2>
                    <button onClick={() => setIsCartOpen(false)} className="text-gray-500 hover:text-black transition-colors">
                        <FiX size={24} />
                    </button>
                </div>

                {/* Cart Items */}
                <div className="flex-1 overflow-y-auto p-6 space-y-6">
                    {cartItems.length === 0 ? (
                        <div className="h-full flex flex-col items-center justify-center text-gray-500">
                            <p className="mb-4">Your cart is currently empty.</p>
                            <button onClick={() => setIsCartOpen(false)} className="text-[#c48b59] underline text-[14px]">Continue Shopping</button>
                        </div>
                    ) : (
                        cartItems.map(item => (
                            <div key={item.id} className="flex gap-4">
                                <div className="w-20 h-20 bg-[#faf8f5] rounded-sm overflow-hidden flex-shrink-0">
                                    <img src={item.image} alt={item.title} className="w-full h-full object-cover" />
                                </div>
                                <div className="flex flex-col justify-between flex-1">
                                    <div>
                                        <div className="flex justify-between items-start mb-1">
                                            <h4 className="font-medium text-[#2c1e16] text-[14px] pr-4">{item.title}</h4>
                                            <button onClick={() => removeFromCart(item.id)} className="text-gray-400 hover:text-red-500"><FiX size={16}/></button>
                                        </div>
                                        <p className="text-[12px] text-gray-500">{item.roastLevel}</p>
                                    </div>
                                    <div className="flex justify-between items-end">
                                        <div className="flex items-center border border-gray-200 rounded-sm">
                                            <button onClick={() => updateQuantity(item.id, item.quantity - 1)} className="px-2 py-1 text-gray-500 hover:text-black"><FiMinus size={12}/></button>
                                            <span className="text-[12px] w-6 text-center">{item.quantity}</span>
                                            <button onClick={() => updateQuantity(item.id, item.quantity + 1)} className="px-2 py-1 text-gray-500 hover:text-black"><FiPlus size={12}/></button>
                                        </div>
                                        <span className="font-medium text-[#2c1e16] text-[14px]">${(item.price * item.quantity).toFixed(2)}</span>
                                    </div>
                                </div>
                            </div>
                        ))
                    )}
                </div>

                {/* Footer */}
                {cartItems.length > 0 && (
                    <div className="p-6 bg-[#faf8f5] border-t border-gray-100">
                        <div className="flex justify-between items-end mb-6">
                            <span className="text-[14px] text-gray-600 uppercase tracking-widest">Subtotal</span>
                            <span className="font-serif text-[24px] text-[#2c1e16]">${cartTotal.toFixed(2)}</span>
                        </div>
                        <p className="text-[12px] text-gray-500 mb-6">Shipping & taxes calculated at checkout.</p>
                        <Link to="/checkout" onClick={() => setIsCartOpen(false)}>
                            <button className="w-full bg-[#2c1e16] text-white py-4 font-medium tracking-widest uppercase text-[12px] hover:bg-[#c48b59] transition-colors rounded-sm">
                                Checkout
                            </button>
                        </Link>
                    </div>
                )}

            </div>
        </>
    );
};

export default MiniCart;
