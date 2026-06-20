import React from 'react'
import { Link } from 'react-router-dom'

const Footer = () => {
  return (
    <footer className="w-full bg-[#faf8f5] py-16 px-6 md:px-16 mt-20 border-t border-gray-200">
        <div className="container mx-auto max-w-[1300px] flex flex-col md:flex-row justify-between items-start md:items-end gap-10">
            <div className="flex flex-col">
                <h2 className="text-[#2c1e16] text-[28px] font-serif font-normal tracking-tight mb-4">LUXE ROAST</h2>
                <p className="text-gray-500 text-[12px] uppercase tracking-widest leading-loose">
                    &copy; {new Date().getFullYear()} LUXE ROAST. CRAFTED<br/>FOR THE DISCERNING PALATE.
                </p>
            </div>
            
            <div className="flex flex-wrap gap-x-10 gap-y-4 text-[14px] text-gray-600">
                <Link to="/privacy" className="hover:text-[#c48b59] transition-colors">Privacy Policy</Link>
                <Link to="/shipping" className="hover:text-[#c48b59] transition-colors">Shipping Info</Link>
                <Link to="/wholesale" className="hover:text-[#c48b59] transition-colors">Wholesale</Link>
                <Link to="/contact" className="hover:text-[#c48b59] transition-colors">Contact Us</Link>
            </div>
        </div>
    </footer>
  )
}

export default Footer