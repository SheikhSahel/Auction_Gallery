import React from 'react';

const Footer = () => {
    const scrollToSection = (sectionId) => {
        const element = document.getElementById(sectionId);
        if (element) {
            element.scrollIntoView({ behavior: "smooth", block: "start" });
        }
    };

    return (
       <div id="how-it-works" className="w-full">
        <footer className='flex justify-center items-center flex-col p-8 sm:p-12 lg:p-16 space-y-3 sm:space-y-4'>
        <button 
          onClick={() => scrollToSection('home')}
          className="btn-ghost text-lg sm:text-xl font-bold cursor-pointer"
        >
          <span className="text-[#003EA4]">Auction</span>
          <span className="text-[#FFD337]">Gallery</span>
        </button>
        <div className="text-sm sm:text-base">
        <span> Bid. </span>
        <span> Win. </span>
        <span> Own. </span>
        </div>
       <div>
       <ul className="flex flex-wrap justify-center items-center gap-2 sm:gap-4 text-xs sm:text-sm lg:text-base font-medium px-1">
          <li>
            <button onClick={() => scrollToSection('home')} className="hover:text-blue-500 cursor-pointer px-2">
              Home
            </button>
          </li>
          <li>
            <button onClick={() => scrollToSection('auctions')} className="hover:text-blue-500 cursor-pointer px-2">
              Auctions
            </button>
          </li>
          <li>
            <button onClick={() => scrollToSection('how-it-works')} className="hover:text-blue-500 cursor-pointer px-2">
              How it works
            </button>
          </li>
        </ul>
       </div>
        <p className="text-xs sm:text-sm text-center">@ 2025 AuctionHub. All rights reserved</p>
        </footer>
       </div>
    );
};

export default Footer;