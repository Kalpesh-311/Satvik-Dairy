
import React from 'react';

const Header: React.FC = () => {
  return (
    <header className="bg-white/80 backdrop-blur-md sticky top-0 z-50 shadow-sm">
      <div className="container mx-auto px-6 py-4 flex justify-between items-center">
        <h1 className="text-3xl font-bold text-orange-900">Satvik Dairy</h1>
        <nav className="hidden md:flex space-x-8">
          <a href="#about" className="text-stone-600 hover:text-orange-900 transition-colors duration-300">About</a>
          <a href="#products" className="text-stone-600 hover:text-orange-900 transition-colors duration-300">Products</a>
          <a href="#explore" className="text-stone-600 hover:text-orange-900 transition-colors duration-300">Flavor Explorer</a>
          <a href="#contact" className="text-stone-600 hover:text-orange-900 transition-colors duration-300">Contact</a>
        </nav>
      </div>
    </header>
  );
};

export default Header;
