import React, { useState, useEffect, useRef, useContext } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { ShopContext } from '../context/ShopContext'
import image from '../assets/hero.png'
import { FiShoppingCart, FiUser, FiMenu, FiX } from 'react-icons/fi';
import MiniCart from './MiniCart';

const navLink = [
    {label:'Shop',path:'/shop'},
    {label:'Origin',path:'/origin'},
    {label:'Our Process',path:'/process'},
    {label:'Subscription',path:'/subscription'}
]

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { cartCount, setIsCartOpen } = useContext(ShopContext);
  const location = useLocation();
  const menuRef = useRef(null);
  const buttonRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        isMenuOpen &&
        menuRef.current &&
        !menuRef.current.contains(event.target) &&
        buttonRef.current &&
        !buttonRef.current.contains(event.target)
      ) {
        setIsMenuOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isMenuOpen]);

  return (
    <nav className='bg-white w-full h-20 flex items-center justify-center px-4 md:px-10 sticky top-0 shadow-sm z-50'> 
        <div className="container mx-auto flex items-center justify-between w-full max-w-[1300px]">
            <div className="md:hidden flex-1 flex justify-start">
                <button ref={buttonRef} onClick={() => setIsMenuOpen(!isMenuOpen)} className="text-black text-2xl focus:outline-none cursor-pointer">
                    {isMenuOpen ? <FiX /> : <FiMenu />}
                </button>
            </div>
            <div className="logo flex-1 flex justify-center md:justify-start">
                <Link to="/">
                    <h1 className='text-black uppercase text-[24px] sm:text-[1.8rem] md:text-[2.2rem] font-serif font-normal text-center whitespace-nowrap tracking-tight m-0'>
                        coffee shop
                    </h1>
                </Link>
            </div>
            <ul className="hidden md:flex flex-1 justify-center space-x-8">
                {navLink.map((item,index)=>(
                    <li key={index}>
                        <Link to={item.path} className={`text-[12px] tracking-widest text-black hover:text-[#c48b59] transition-colors uppercase font-medium pb-1 ${location.pathname === item.path ? 'border-b border-black' : ''}`}>
                            {item.label}
                        </Link>
                    </li>
                ))}
            </ul>
            <div className='flex gap-4 items-center flex-1 justify-end'>
                <button onClick={() => setIsCartOpen(true)} className="relative text-black hover:text-[#c48b59] transition-colors cursor-pointer">
                    <FiShoppingCart className='text-xl' />
                    {cartCount > 0 && (
                        <span className="absolute -top-2 -right-2 bg-[#2c1e16] text-white text-[9px] w-4 h-4 flex items-center justify-center rounded-full font-medium">
                            {cartCount}
                        </span>
                    )}
                </button>
                <Link to="/user"><FiUser className='text-black hover:text-[#c48b59] transition-colors text-xl cursor-pointer' /></Link>
            </div>
            
        </div>
        {isMenuOpen && (
            <div ref={menuRef} className="absolute top-20 left-0 w-[250px] bg-white shadow-lg flex flex-col items-baseline py-6 space-y-4 md:hidden border-t h-[calc(100vh-5rem)] z-50">
                {navLink.map((item,index)=>(
                        <Link 
                            key={index} 
                            to={item.path} 
                            onClick={() => setIsMenuOpen(false)}
                            className='text-black text-sm tracking-widest uppercase font-medium hover:text-[#c48b59] transition-colors ms-5'
                        >
                            {item.label}
                        </Link>
                ))}
            </div>
        )}
        <MiniCart />
    </nav>
  )
}

export default Header