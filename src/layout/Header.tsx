"use client";
import { useState } from "react";
import { FaBars, FaSearch, FaUser, FaHeart, FaShoppingCart, FaTimes } from "react-icons/fa";
import { IoInformationCircleOutline } from "react-icons/io5";
import logo from "../assets/images/Logo.png";
import Link from "next/link";

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="w-full font-sans">
      <div className="flex justify-between items-center px-4 md:px-20 py-2 bg-[#272343] text-white text-xs md:text-sm">
        <p className="hidden sm:block">Free shipping on all orders over $50</p>
        
        <div className="flex items-center gap-4 md:gap-6 w-full sm:w-auto justify-between sm:justify-end">
          <select className="bg-transparent border-none outline-none cursor-pointer">
            <option value="en" className="text-black">En</option>
            <option value="az" className="text-black">Az</option>
            <option value="ru" className="text-black">Ru</option>
          </select>
          <div className="flex gap-4">
            <span className="cursor-pointer">Faqs</span>
            <span className="flex items-center gap-1 cursor-pointer">
              <IoInformationCircleOutline /> Need Help
            </span>
          </div>
        </div>
      </div>

      <header className="flex justify-between items-center px-6 md:px-20 h-20 bg-[#F0F2F3] relative">
        <div className="logo shrink-0">
          <img src={logo.src} alt="Logo" className="h-8 md:h-10 w-auto object-contain" />
        </div>

        <nav className="hidden lg:flex grow justify-center">
          <ul className="flex gap-8 text-[#636270] font-medium">
            <Link href="/"><li className="text-[#029FAE] cursor-pointer">Home</li></Link>
            <Link href="/about"><li className="hover:text-[#029FAE] cursor-pointer transition">About</li></Link>
            <Link href="/shop"><li className="hover:text-[#029FAE] cursor-pointer transition">Shop</li></Link>
            <Link href="/contact"><li className="hover:text-[#029FAE] cursor-pointer transition">Contact</li></Link>
          </ul>
        </nav>

        <div className="icons flex items-center gap-3 md:gap-5 text-lg md:text-xl text-[#272343]">
          <FaUser className="hidden sm:block cursor-pointer hover:text-[#029FAE]" />
          <FaHeart className="hidden sm:block cursor-pointer hover:text-[#029FAE]" />
          <div className="relative cursor-pointer">
            <FaShoppingCart className="hover:text-[#029FAE]" />
            <span className="absolute -top-2 -right-2 bg-[#029FAE] text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center">
              2
            </span>
          </div>
          <button 
            className="lg:hidden text-2xl ml-2"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <FaTimes /> : <FaBars />}
          </button>
        </div>

        {isOpen && (
          <div className="absolute top-20 left-0 w-full bg-white z-50 shadow-lg lg:hidden">
            <ul className="flex flex-col p-6 gap-4 text-[#636270] font-medium">
              <Link href="/" onClick={() => setIsOpen(false)}><li className="text-[#029FAE]">Home</li></Link>
              <Link href="/about" onClick={() => setIsOpen(false)}><li>About</li></Link>
              <Link href="/shop" onClick={() => setIsOpen(false)}><li>Shop</li></Link>
              <Link href="/contact" onClick={() => setIsOpen(false)}><li>Contact</li></Link>
              <hr />
              <li className="flex items-center gap-2"><FaUser /> Profile</li>
              <li className="flex items-center gap-2"><FaHeart /> Wishlist</li>
            </ul>
          </div>
        )}
      </header>

      <div className="bg-white px-6 md:px-20 py-4 flex flex-col md:flex-row justify-between items-center border-b border-gray-100 gap-4">
        <div className="flex items-center gap-4 w-full md:w-auto">
          <button className="hidden sm:flex items-center gap-2 border border-gray-200 px-4 py-2 rounded-md hover:bg-gray-50 transition shrink-0">
            <FaBars /> All Categories
          </button>
          
          <div className="relative w-full">
            <input 
              type="text" 
              placeholder="Search..." 
              className="bg-[#F0F2F3] px-4 py-2 rounded-md w-full md:w-72 outline-none focus:ring-1 focus:ring-[#029FAE]"
            />
            <FaSearch className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400" />
          </div>
        </div>

        <div className="hidden sm:flex items-center gap-2 text-sm">
          <span className="text-gray-500">Contact:</span>
          <p className="font-bold text-[#272343]">(808) 555-0111</p>
        </div>
      </div>

    </div>
  );
};

export default Header;