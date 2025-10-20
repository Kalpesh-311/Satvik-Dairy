
import React from 'react';

const About: React.FC = () => {
  return (
    <section id="about" className="py-20 bg-white">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center gap-12">
          <div className="md:w-1/2">
            <img 
              src="https://media.istockphoto.com/id/1297005860/photo/raw-milk-being-poured-into-container.jpg?s=612x612&w=0&k=20&c=5Xumh49_zYs9GjLkGpZXM41tS17K8M-svN9jLMv0JpE=" 
              alt="Fresh dairy ingredients" 
              className="rounded-lg shadow-2xl object-cover w-full h-full"
            />
          </div>
          <div className="md:w-1/2">
            <h2 className="text-4xl font-bold text-orange-900 mb-6">Rooted in Purity</h2>
            <p className="text-lg text-stone-700 mb-4">
              At Satvik Dairy, we believe in the magic of simplicity and purity. Our journey began with a passion for recreating the authentic, nostalgic tastes of Indian dairy treats from our childhood.
            </p>
            <p className="text-lg text-stone-700">
              We use only the finest, all-natural ingredients—rich milk, fresh fruits, and aromatic spices—slow-churned and crafted in small batches. Every scoop is a promise of quality, tradition, and a moment of pure bliss.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
