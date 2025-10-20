
import React, { useState, useCallback } from 'react';
import { generateFlavorDescription, FlavorResult } from '../services/geminiService';
import Loader from './Loader';

const FlavorExplorer: React.FC = () => {
  const [flavor, setFlavor] = useState<string>('');
  const [result, setResult] = useState<FlavorResult | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = useCallback(async (e: React.FormEvent) => {
    e.preventDefault();
    if (!flavor.trim()) {
      setError('Please enter a flavor or ingredient.');
      return;
    }
    setIsLoading(true);
    setError(null);
    setResult(null);

    try {
      const data = await generateFlavorDescription(flavor);
      setResult(data);
    } catch (err) {
      setError('Sorry, we couldn\'t conjure up a flavor right now. Please try again.');
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  }, [flavor]);

  return (
    <section 
      id="explore" 
      className="py-20 bg-cover bg-fixed"
      style={{ backgroundImage: "url('https://picsum.photos/1600/900?image=993')" }}
    >
      <div className="container mx-auto px-6">
        <div className="bg-white/90 backdrop-blur-sm p-8 md:p-12 rounded-xl shadow-2xl max-w-3xl mx-auto">
          <h2 className="text-4xl font-bold text-orange-900 text-center mb-4">Flavor Explorer</h2>
          <p className="text-stone-700 text-center mb-8">
            Curious about a flavor? Enter an ingredient and let our AI chef create a unique Satvik Dairy delight just for you!
          </p>
          <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-4 mb-8">
            <input
              type="text"
              value={flavor}
              onChange={(e) => setFlavor(e.target.value)}
              placeholder="e.g., Mango, Rose, Cardamom..."
              className="flex-grow p-3 border-2 border-stone-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-amber-500 transition duration-300"
              disabled={isLoading}
            />
            <button
              type="submit"
              className="bg-orange-800 text-white font-bold py-3 px-8 rounded-lg hover:bg-orange-900 transition-colors duration-300 disabled:bg-stone-400 flex items-center justify-center"
              disabled={isLoading}
            >
              {isLoading ? <Loader /> : 'Create Flavor'}
            </button>
          </form>

          {error && <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded-lg text-center">{error}</div>}
          
          {result && (
            <div className="bg-orange-50 p-6 rounded-lg animate-fade-in">
              <h3 className="text-3xl font-bold text-orange-900 mb-3">{result.productName}</h3>
              <p className="text-stone-700 mb-4">{result.description}</p>
              <h4 className="text-xl font-semibold text-orange-900 mb-2">Perfect Pairings:</h4>
              <ul className="list-disc list-inside text-stone-600 space-y-1">
                {result.pairings.map((p, i) => <li key={i}>{p}</li>)}
              </ul>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default FlavorExplorer;
