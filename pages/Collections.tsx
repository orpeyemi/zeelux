import React from 'react';
import { Link } from 'react-router-dom';
import { COLLECTIONS } from '../constants';
import { useScrollReveal } from '../hooks/useScrollReveal';

const Collections: React.FC = () => {
  useScrollReveal();

  return (
    <div className="pt-8 pb-32 bg-white min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center py-24 animate-fade-in-up">
          <span className="text-brand-gold text-xs font-bold tracking-[0.4em] uppercase mb-4 block">Curated Editions</span>
          <h1 className="font-serif text-5xl md:text-7xl font-bold text-brand-black mb-8">Collections</h1>
          <p className="text-gray-500 max-w-2xl mx-auto text-xl font-light leading-relaxed">
            Every piece is a dialogue between classic tailoring and contemporary vision.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {COLLECTIONS.map((collection, idx) => (
            <Link 
              key={collection.id} 
              to={`/collections/${collection.id}/products`} 
              className="group relative block aspect-[4/3] md:aspect-[16/10] overflow-hidden bg-gray-50 reveal shadow-lg"
              style={{ transitionDelay: `${0.1 * idx}s` }}
            >
              <img 
                src={collection.image} 
                alt={collection.name} 
                className="object-cover w-full h-full transition-transform duration-[2.5s] cubic-bezier(0.16, 1, 0.3, 1) group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-brand-black/40 group-hover:bg-brand-black/20 transition-all duration-700" />
              
              <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-10">
                <span className="text-brand-gold text-xs uppercase tracking-[0.4em] font-bold mb-4 opacity-0 group-hover:opacity-100 transform translate-y-6 group-hover:translate-y-0 transition-all duration-700">
                  {collection.tagline}
                </span>
                <h2 className="font-serif text-4xl md:text-5xl text-white font-bold mb-6 drop-shadow-lg">
                  {collection.name}
                </h2>
                <div className="h-0.5 w-16 bg-white/40 mb-8 group-hover:w-32 group-hover:bg-brand-gold transition-all duration-700"></div>
                <p className="text-white/90 max-w-sm text-base hidden md:block opacity-0 group-hover:opacity-100 transform translate-y-6 group-hover:translate-y-0 transition-all duration-700 delay-100 font-light">
                  {collection.description}
                </p>
                <div className="mt-10 overflow-hidden">
                  <span className="inline-block px-10 py-3 border border-white text-white text-xs font-bold uppercase tracking-[0.3em] hover:bg-white hover:text-brand-black transition-all duration-500 opacity-0 group-hover:opacity-100 transform translate-y-full group-hover:translate-y-0 delay-200">
                    Discover
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>

      </div>
    </div>
  );
};

export default Collections;