
import React from 'react';

const Hero: React.FC = () => {
  return (
    <section 
      className="relative h-[80vh] bg-cover bg-center text-white flex items-center justify-center" 
      style={{ backgroundImage: "url('https://picsum.photos/1600/900?image=283')" }}
    >
      <div className="absolute inset-0 bg-black/50"></div>
      <div className="relative z-10 text-center px-4">
        <h2 className="text-5xl md:text-7xl font-bold mb-4 drop-shadow-lg">A Taste of Tradition</h2>
        <p className="text-xl md:text-2xl max-w-2xl mx-auto drop-shadow-md">
          Experience the pure, authentic flavors of India with our handcrafted Kulfis, Lassis, and Natural Ice Creams.
        </p>
        <a 
          href="#products" 
          className="mt-8 inline-block bg-amber-500 text-orange-900 font-bold py-3 px-8 rounded-full text-lg hover:bg-amber-400 transition-all duration-300 shadow-lg transform hover:scale-105"
        >
          Discover Our Delights
        </a>
      </div>
    </section>
  );
};

export default Hero;
