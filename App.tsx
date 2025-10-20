
import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Products from './components/Products';
import FlavorExplorer from './components/FlavorExplorer';
import Gallery from './components/Gallery';
import Contact from './components/Contact';
import Footer from './components/Footer';

const App: React.FC = () => {
  return (
    <div className="bg-orange-50 text-stone-800">
      <Header />
      <main>
        <Hero />
        <About />
        <Products />
        <FlavorExplorer />
        <Gallery />
        <Contact />
      </main>
      <Footer />
    </div>
  );
};

export default App;
