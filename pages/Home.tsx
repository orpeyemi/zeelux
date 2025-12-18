import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Star } from 'lucide-react';
import { COLLECTIONS } from '../constants';
import { useShop } from '../context/ShopContext';
import ProductCard from '../components/ProductCard';
import { useScrollReveal } from '../hooks/useScrollReveal';

const Home: React.FC = () => {
  useScrollReveal();
  const { products } = useShop();
  
  // Display top 8 products to ensure the trending section is fully visible and impactful
  const featuredProducts = products.slice(0, 8);

  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section - Matching Screenshot Desaturated Look */}
      <section className="relative h-[90vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img 
            src="https://images.unsplash.com/photo-1523381210434-271e8be1f52b?w=1920&q=80" 
            alt="ZeeLux World Store Interior" 
            className="w-full h-full object-cover grayscale opacity-40 animate-fade-in"
          />
          <div className="absolute inset-0 bg-white/20" />
        </div>
        
        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
          <span className="block text-brand-gold tracking-[0.6em] text-[10px] md:text-xs font-bold mb-8 uppercase animate-fade-in-up opacity-0" style={{ animationDelay: '0.2s' }}>
            The Global Standard
          </span>
          <h1 className="font-serif text-6xl md:text-8xl lg:text-9xl font-bold text-brand-black mb-10 leading-tight animate-fade-in-up opacity-0 uppercase tracking-tighter" style={{ animationDelay: '0.4s' }}>
            ZeeLux <br/> WORLD
          </h1>
          <p className="text-gray-500 text-sm md:text-base mb-14 max-w-lg mx-auto font-light tracking-widest animate-fade-in-up opacity-0 uppercase" style={{ animationDelay: '0.6s' }}>
            Curated Excellence • Unrivaled Tailoring • Avant-Garde Vision
          </p>
          <div className="animate-fade-in-up opacity-0" style={{ animationDelay: '0.8s' }}>
            <Link 
              to="/collections/all/products" 
              className="inline-flex items-center px-14 py-5 bg-brand-black text-white text-[9px] font-bold tracking-[0.4em] uppercase hover:bg-brand-gold transition-all duration-500 transform hover:scale-105 rounded-full shadow-2xl"
            >
              DISCOVER MORE <ArrowRight size={14} className="ml-3" />
            </Link>
          </div>
        </div>
        
        {/* Custom Scroll Indicator matching screenshot style */}
        <div className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center">
          <div className="w-[1px] h-20 bg-brand-black/10 relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-1/2 bg-brand-gold animate-[scroll-dot_3s_infinite] translate-y-full" />
          </div>
          <div className="w-1.5 h-1.5 bg-brand-gold rounded-full mt-2" />
        </div>
        
        <style>{`
          @keyframes scroll-dot {
            0% { transform: translateY(-100%); }
            100% { transform: translateY(200%); }
          }
        `}</style>
      </section>

      {/* About Section */}
      <section className="py-40 bg-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-20 items-center">
            <div className="relative reveal">
              <div className="absolute -top-6 -left-6 w-full h-full border border-brand-gold/10 z-0 hidden md:block rounded-3xl"></div>
              <div className="overflow-hidden rounded-3xl shadow-2xl">
                <img 
                  src="https://images.unsplash.com/photo-1537832816519-689ad163238b?w=800&q=80" 
                  alt="Elite Selection" 
                  className="relative z-10 w-full h-auto hover-img-zoom grayscale hover:grayscale-0 transition-all duration-700" 
                />
              </div>
            </div>
            <div className="md:pl-12 reveal" style={{ transitionDelay: '0.2s' }}>
              <span className="text-brand-gold text-[10px] font-bold tracking-[0.6em] uppercase mb-6 block">Our Identity</span>
              <h2 className="font-serif text-5xl md:text-7xl font-bold text-brand-black mb-10 leading-tight">Mastery Of Silhouette</h2>
              <p className="text-gray-500 text-lg leading-relaxed mb-10 font-light max-w-md">
                ZeeLux World represents the pinnacle of modern luxury. Every piece is a dialogue between traditional artisan craft and contemporary urban vision.
              </p>
              <div className="flex items-center space-x-2 text-brand-gold mb-12">
                {[...Array(5)].map((_, i) => <Star key={i} className="fill-current" size={14} />)}
                <span className="text-brand-black text-[10px] font-bold tracking-[0.4em] ml-6 uppercase">Certified Archives</span>
              </div>
              <Link to="/collections" className="text-brand-black font-bold text-[10px] tracking-[0.5em] uppercase border-b border-brand-gold pb-3 hover:text-brand-gold transition-colors">
                EXPLORE EDITIONS
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Seasonal Grid */}
      <section className="py-40 bg-brand-gray/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-end mb-24 gap-4 reveal">
            <div>
              <span className="text-brand-gold uppercase tracking-[0.6em] text-[10px] font-bold mb-6 block">The Seasonal Edit</span>
              <h2 className="font-serif text-5xl font-bold text-brand-black">Iconic Sets</h2>
            </div>
            <Link to="/collections" className="group flex items-center text-[10px] font-bold text-brand-black hover:text-brand-gold transition-colors tracking-[0.4em] uppercase">
              VIEW ALL <ArrowRight size={14} className="ml-3 group-hover:translate-x-2 transition-transform" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {COLLECTIONS.slice(0, 3).map((collection, idx) => (
              <Link 
                key={collection.id} 
                to={`/collections/${collection.id}/products`} 
                className="group block relative h-[650px] overflow-hidden reveal rounded-[3rem] shadow-2xl"
                style={{ transitionDelay: `${0.1 * idx}s` }}
              >
                <img 
                  src={collection.image} 
                  alt={collection.name} 
                  className="w-full h-full object-cover transition-transform duration-[2.5s] ease-out group-hover:scale-110 grayscale group-hover:grayscale-0" 
                />
                <div className="absolute inset-0 bg-gradient-to-t from-brand-black/95 via-brand-black/20 to-transparent opacity-90" />
                <div className="absolute bottom-16 left-12 right-12 text-white translate-y-6 group-hover:translate-y-0 transition-transform duration-700">
                  <p className="text-[10px] font-bold tracking-[0.6em] mb-4 opacity-70 uppercase">{collection.tagline}</p>
                  <h3 className="font-serif text-4xl font-bold mb-10">{collection.name}</h3>
                  <div className="w-16 h-[1px] bg-brand-gold group-hover:w-full transition-all duration-700" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Trending Products Section - Ensuring visibility of default products */}
      <section className="py-40 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
           <div className="text-center mb-28 reveal">
            <span className="text-brand-gold text-[10px] font-bold tracking-[0.6em] uppercase mb-6 block">Curated Essentials</span>
            <h2 className="font-serif text-5xl md:text-7xl font-bold text-brand-black">Trending Now</h2>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-y-32 gap-x-12">
            {featuredProducts.length > 0 ? (
              featuredProducts.map((product, idx) => (
                <div key={product.id} className="reveal" style={{ transitionDelay: `${0.05 * idx}s` }}>
                  <ProductCard product={product} />
                </div>
              ))
            ) : (
              <div className="col-span-full py-40 text-center">
                <p className="text-gray-400 font-serif italic text-2xl">The collection is currently evolving.</p>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Luxury Membership Section */}
      <section className="py-40 bg-brand-black relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 pointer-events-none">
          <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')]" />
        </div>
        <div className="max-w-3xl mx-auto px-4 text-center relative z-10 reveal">
          <h2 className="font-serif text-6xl font-bold text-white mb-10">ZeeLux Privé</h2>
          <p className="text-gray-400 mb-16 text-lg font-light tracking-[0.2em] uppercase">Join the inner circle of global fashion</p>
          <div className="flex flex-col sm:flex-row gap-6 max-w-xl mx-auto">
            <input 
              type="email" 
              placeholder="YOUR@IDENTITY.EMAIL" 
              className="flex-grow bg-white/5 border border-white/10 text-white px-8 py-5 text-[10px] font-bold tracking-[0.5em] focus:outline-none focus:border-brand-gold transition-colors rounded-2xl"
            />
            <button className="px-14 py-5 bg-brand-gold text-white text-[10px] font-bold tracking-[0.5em] uppercase hover:bg-white hover:text-brand-black transition-all duration-500 rounded-2xl shadow-xl">
              SUBSCRIBE
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;