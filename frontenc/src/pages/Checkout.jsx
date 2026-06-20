import React, { useContext } from 'react'
import { FiLock } from 'react-icons/fi'
import { ShopContext } from '../context/ShopContext'

const InputField = ({ placeholder, type = "text", className = "" }) => (
    <input 
        type={type} 
        placeholder={placeholder} 
        className={`w-full border border-gray-300 p-3 text-[14px] outline-none focus:border-[#2c1e16] transition-colors ${className}`} 
    />
);

const Checkout = () => {
  const { cartItems, cartTotal } = useContext(ShopContext);

  return (
    <div className="w-full min-h-screen bg-white">
        <div className="max-w-[1200px] mx-auto flex flex-col lg:flex-row min-h-screen">
            
            {/* Left Column - Forms */}
            <div className="flex-1 px-6 md:px-16 pt-12 pb-24">
                
                {/* Express Checkout */}
                <div className="mb-10">
                    <h3 className="text-[12px] uppercase tracking-widest text-gray-500 mb-4 text-center">Express Checkout</h3>
                    <div className="flex gap-4">
                        <button className="flex-1 bg-[#5a31f4] text-white py-3 rounded-[4px] font-medium hover:bg-[#4a26cc] transition-colors">ShopPay</button>
                        <button className="flex-1 bg-[#f6c653] text-[#2c1e16] py-3 rounded-[4px] font-medium hover:bg-[#e0b040] transition-colors">PayPal</button>
                    </div>
                </div>

                <div className="flex items-center gap-4 mb-10">
                    <div className="flex-1 h-[1px] bg-gray-200"></div>
                    <span className="text-[11px] uppercase tracking-widest text-gray-500">Or continue below</span>
                    <div className="flex-1 h-[1px] bg-gray-200"></div>
                </div>

                {/* Contact */}
                <div className="mb-12">
                    <div className="flex justify-between items-end mb-4">
                        <h2 className="font-serif text-[28px] text-[#2c1e16]">Contact</h2>
                        <button className="text-[13px] text-gray-600 underline">Log in</button>
                    </div>
                    <InputField placeholder="Email or mobile phone number" className="mb-4 rounded-[4px]" />
                    <label className="flex items-center gap-3 cursor-pointer">
                        <input type="checkbox" className="w-4 h-4 rounded-sm border-gray-300 accent-[#2c1e16]" />
                        <span className="text-[14px] text-gray-600">Email me with news and offers</span>
                    </label>
                </div>

                {/* Delivery */}
                <div className="mb-12">
                    <h2 className="font-serif text-[28px] text-[#2c1e16] mb-4">Delivery</h2>
                    <div className="space-y-4">
                        <select className="w-full border border-gray-300 p-3 text-[14px] text-gray-700 outline-none focus:border-[#2c1e16] transition-colors rounded-[4px] bg-white appearance-none">
                            <option>United States</option>
                            <option>Canada</option>
                        </select>
                        <div className="flex gap-4">
                            <InputField placeholder="First name" className="rounded-[4px]" />
                            <InputField placeholder="Last name" className="rounded-[4px]" />
                        </div>
                        <InputField placeholder="Address" className="rounded-[4px]" />
                        <InputField placeholder="Apartment, suite, etc. (optional)" className="rounded-[4px]" />
                        <div className="flex gap-4">
                            <InputField placeholder="City" className="rounded-[4px]" />
                            <select className="w-1/3 border border-gray-300 p-3 text-[14px] text-gray-700 outline-none focus:border-[#2c1e16] transition-colors rounded-[4px] bg-white appearance-none">
                                <option>State</option>
                                <option>CA</option>
                                <option>NY</option>
                            </select>
                            <InputField placeholder="ZIP code" className="rounded-[4px] w-1/3" />
                        </div>
                    </div>
                </div>

                {/* Payment */}
                <div>
                    <h2 className="font-serif text-[28px] text-[#2c1e16] mb-2">Payment</h2>
                    <p className="flex items-center gap-2 text-[13px] text-gray-500 mb-6">
                        <FiLock size={14} /> All transactions are secure and encrypted.
                    </p>
                    
                    <div className="border border-gray-300 rounded-[6px] overflow-hidden">
                        <div className="flex items-center justify-between p-4 bg-[#faf8f5] border-b border-gray-300">
                            <label className="flex items-center gap-3 font-medium text-[14px] text-[#2c1e16]">
                                <input type="radio" checked readOnly className="w-4 h-4 accent-[#2c1e16]" />
                                Credit card
                            </label>
                            <div className="flex gap-2">
                                <span className="bg-white border border-gray-200 text-[10px] px-2 py-0.5 rounded-sm font-bold">VISA</span>
                                <span className="bg-white border border-gray-200 text-[10px] px-2 py-0.5 rounded-sm font-bold">MC</span>
                            </div>
                        </div>
                        <div className="p-4 bg-[#faf8f5]/50 space-y-4">
                            <InputField placeholder="Card number" className="bg-white rounded-[4px]" />
                            <div className="flex gap-4">
                                <InputField placeholder="Expiration date (MM / YY)" className="bg-white rounded-[4px]" />
                                <InputField placeholder="Security code" className="bg-white rounded-[4px]" />
                            </div>
                            <InputField placeholder="Name on card" className="bg-white rounded-[4px]" />
                        </div>
                    </div>
                </div>

            </div>

            {/* Right Column - Order Summary */}
            <div className="w-full lg:w-[45%] bg-[#faf8f5] px-6 md:px-12 pt-12 pb-24 lg:border-l border-gray-200">
                <h2 className="font-serif text-[28px] text-[#2c1e16] mb-8">Order Summary</h2>

                <div className="space-y-6 mb-8">
                    {cartItems.map((item) => (
                        <div key={item.id} className="flex gap-4 items-center">
                            <div className="relative">
                                <div className="w-16 h-16 bg-gray-200 rounded-md overflow-hidden border border-gray-200">
                                    <img src={item.image} alt={item.title} className="w-full h-full object-cover" />
                                </div>
                                <span className="absolute -top-2 -right-2 bg-gray-500 text-white text-[11px] font-medium w-5 h-5 flex items-center justify-center rounded-full">
                                    {item.quantity}
                                </span>
                            </div>
                            <div className="flex-1">
                                <h4 className="font-medium text-[#2c1e16] text-[14px]">{item.title}</h4>
                                <p className="text-[12px] text-gray-500">{item.variant}</p>
                            </div>
                            <div className="font-medium text-[#2c1e16] text-[14px]">
                                ${(item.price * item.quantity).toFixed(2)}
                            </div>
                        </div>
                    ))}
                    {cartItems.length === 0 && (
                        <div className="text-gray-500 text-[14px]">Your cart is empty.</div>
                    )}
                </div>

                <div className="flex gap-4 mb-8">
                    <InputField placeholder="Discount code" className="bg-white rounded-[4px]" />
                    <button className="bg-transparent border border-gray-300 text-[#2c1e16] px-6 rounded-[4px] font-medium text-[14px] hover:border-[#2c1e16] transition-colors">Apply</button>
                </div>

                <div className="space-y-3 border-t border-gray-200 pt-6 mb-6">
                    <div className="flex justify-between text-[14px] text-gray-600">
                        <span>Subtotal</span>
                        <span className="font-medium text-[#2c1e16]">${cartTotal.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between text-[14px] text-gray-600">
                        <span>Shipping</span>
                        <span className="text-gray-500">Calculated at next step</span>
                    </div>
                    <div className="flex justify-between text-[14px] text-gray-600">
                        <span>Estimated taxes</span>
                        <span className="font-medium text-[#2c1e16]">$0.00</span>
                    </div>
                </div>

                <div className="flex justify-between items-end border-t border-gray-200 pt-6 mb-8">
                    <span className="text-[18px] text-[#2c1e16]">Total</span>
                    <div className="flex items-end gap-2">
                        <span className="text-[12px] text-gray-500 mb-1">USD</span>
                        <span className="font-serif text-[32px] text-[#2c1e16] leading-none">${cartTotal.toFixed(2)}</span>
                    </div>
                </div>

                <button className="w-full bg-[#2c1e16] text-white py-5 rounded-[4px] font-medium tracking-widest uppercase text-[13px] hover:bg-[#c48b59] transition-colors flex items-center justify-center gap-3">
                    <FiLock size={16} /> Place Order
                </button>

            </div>

        </div>
    </div>
  )
}

export default Checkout