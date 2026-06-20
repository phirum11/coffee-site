import React, { createContext, useState } from 'react';
import { products } from '../assets/data/products';

export const ShopContext = createContext(null);

export const ShopContextProvider = ({ children }) => {
    const [cartItems, setCartItems] = useState([]);
    const [isCartOpen, setIsCartOpen] = useState(false);

    const addToCart = (product) => {
        setCartItems(prev => {
            const existing = prev.find(item => item.id === product.id);
            if (existing) {
                return prev.map(item => item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item);
            }
            return [...prev, { ...product, quantity: 1 }];
        });
        setIsCartOpen(true);
    };

    const removeFromCart = (id) => {
        setCartItems(prev => {
            const recursiveRemove = (items, targetId, index = 0, result = []) => {
                if (index >= items.length) return result;
                if (items[index].id !== targetId) {
                    result.push(items[index]);
                }
                return recursiveRemove(items, targetId, index + 1, result);
            };
            
            return recursiveRemove(prev, id);
        });
    };

    const updateQuantity = (id, newQuantity) => {
        if (newQuantity < 1) return removeFromCart(id);
        setCartItems(prev => prev.map(item => item.id === id ? { ...item, quantity: newQuantity } : item));
    };

    const cartCount = cartItems.reduce((total, item) => total + item.quantity, 0);
    const cartTotal = cartItems.reduce((total, item) => total + (item.price * item.quantity), 0);

    const contextValue = {
        products,
        cartItems,
        addToCart,
        removeFromCart,
        updateQuantity,
        cartCount,
        cartTotal,
        isCartOpen,
        setIsCartOpen
    };

    return (
        <ShopContext.Provider value={contextValue}>
            {children}
        </ShopContext.Provider>
    );
};
