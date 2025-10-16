import React, { useState, useRef, useEffect } from "react";
import { FaUser } from "react-icons/fa";

const Navbar = ({ cartItems, handleRemoveFromCart }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const cartRef = useRef();

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
    }
    setMobileMenuOpen(false);
  };

  // Close cart popup when clicking outside
  useEffect(() => {
    function handleClickOutside(event) {
      if (cartRef.current && !cartRef.current.contains(event.target)) {
        setCartOpen(false);
      }
    }
    if (cartOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    } else {
      document.removeEventListener("mousedown", handleClickOutside);
    }
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [cartOpen]);

  return (
    <div id="home" className="navbar bg-base-100 shadow-sm sticky top-0 z-50 px-4 lg:px-8">
      <div className="flex-1">
        <button 
          onClick={() => scrollToSection('home')}
          className="btn-ghost text-lg sm:text-xl font-bold cursor-pointer"
        >
          <span className="text-[#003EA4]">Auction</span>
          <span className="text-[#FFD337]">Gallery</span>
        </button>
      </div>
      {/* Desktop Menu */}
      <div className="hidden lg:flex flex-none">
        <ul className="menu menu-horizontal px-1 text-base font-medium space-x-4">
          <li>
            <button onClick={() => scrollToSection('home')} className="hover:text-blue-500">
              Home
            </button>
          </li>
          <li>
            <button onClick={() => scrollToSection('auctions')} className="hover:text-blue-500">
              Auctions
            </button>
          </li>
          <li>
            <button onClick={() => scrollToSection('how-it-works')} className="hover:text-blue-500">
              How it works
            </button>
          </li>
        </ul>
      </div>

      <div className="flex-none flex items-center gap-2">
        <div className="relative" ref={cartRef}>
          <button
            type="button"
            className="btn btn-ghost btn-circle hover:bg-gray-200 transition-colors cursor-pointer"
            aria-label="View cart"
            title="View cart"
            onClick={() => setCartOpen((open) => !open)}
          >
            <div className="indicator">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-5 w-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"
                />
              </svg>
              {cartItems && cartItems.length > 0 && (
                <span className="badge badge-sm indicator-item bg-red-500 text-white">{cartItems.length}</span>
              )}
            </div>
          </button>
          {cartOpen && (
            <div className="absolute right-0 mt-2 w-64 max-h-80 overflow-y-auto bg-white shadow-lg rounded-lg z-50 border border-gray-200">
              <div className="p-4 border-b font-semibold text-gray-700 flex items-center justify-between">
                Cart
                <span className="text-xs text-gray-500">{cartItems.length} item{cartItems.length !== 1 ? 's' : ''}</span>
              </div>
              {cartItems.length === 0 ? (
                <div className="p-4 text-center text-gray-500 text-sm">No items in cart</div>
              ) : (
                <ul className="divide-y divide-gray-100">
                  {cartItems.map((item) => (
                    <li key={item.id} className="flex items-center gap-2 p-2">
                      <img src={item.image} alt={item.title} className="w-10 h-10 rounded object-cover" />
                      <div className="flex-1 min-w-0">
                        <div className="font-medium text-sm truncate">{item.title}</div>
                        <div className="text-xs text-gray-500">${item.currentBidPrice}</div>
                      </div>
                      <button
                        onClick={() => handleRemoveFromCart(item)}
                        className="text-red-500 hover:text-red-700 text-lg font-bold px-2"
                        title="Remove"
                      >
                        &times;
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          )}
        </div>
        <button
          type="button"
          className="btn btn-ghost btn-circle avatar hover:bg-gray-200 transition-colors"
          aria-label="User profile"
          title="User profile"
        >
          <FaUser className="w-5 h-5 text-gray-700" />
        </button>
        {/* Mobile Menu Button */}
        <div className="lg:hidden">
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="btn btn-ghost btn-circle"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-6 w-6"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M4 6h16M4 12h16M4 18h16"
              />
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {mobileMenuOpen && (
        <div className="absolute top-full left-0 right-0 bg-base-100 shadow-lg lg:hidden">
          <ul className="menu menu-vertical w-full p-4 space-y-2">
            <li>
              <button onClick={() => scrollToSection('home')} className="hover:text-blue-500 text-left w-full">
                Home
              </button>
            </li>
            <li>
              <button onClick={() => scrollToSection('auctions')} className="hover:text-blue-500 text-left w-full">
                Auctions
              </button>
            </li>
            <li>
              <button onClick={() => scrollToSection('how-it-works')} className="hover:text-blue-500 text-left w-full">
                How it works
              </button>
            </li>
          </ul>
        </div>
      )}
    </div>
  );
};

export default Navbar;
