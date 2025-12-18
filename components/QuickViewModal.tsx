import React, { useState, useEffect, useRef } from 'react';
import { Product } from '../types';
import { X, ShoppingBag, ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { useCart } from '../context/CartContext';

interface QuickViewModalProps {
  product: Product;
  isOpen: boolean;
  onClose: () => void;
}

const QuickViewModal: React.FC<QuickViewModalProps> = ({ product, isOpen, onClose }) => {
  const { addToCart } = useCart();
  const [selectedSize, setSelectedSize] = useState<string>('');
  const [selectedColor, setSelectedColor] = useState<string>('');
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [error, setError] = useState<string>('');
  const [mounted, setMounted] = useState(false);
  
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  // Modal lifecycle and internal reveal logic
  useEffect(() => {
    if (isOpen) {
      setTimeout(() => setMounted(true), 10);
      document.body.style.overflow = 'hidden';
      setActiveImageIndex(0);
      setSelectedSize('');
      setSelectedColor('');
      setError('');

      // Internal Scroll Reveal Observer
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('active');
            }
          });
        },
        { 
          root: scrollContainerRef.current,
          threshold: 0.1 
        }
      );

      const revealElements = document.querySelectorAll('.modal-reveal');
      revealElements.forEach((el) => observer.observe(el));

      return () => {
        observer.disconnect();
      };
    } else {
      setMounted(false);
      document.body.style.overflow = 'auto';
    }
    return () => { document.body.style.overflow = 'auto'; };
  }, [isOpen]);

  if (!isOpen) return null;

  const handleAddToCart = () => {
    if (!selectedSize) {
      setError('Please select a size');
      return;
    }
    if (!selectedColor) {
      setError('Please select a color');
      return;
    }
    setError('');
    
    // Logic: Add to cart and close modal
    addToCart(product, selectedSize, selectedColor);
    onClose();
  };

  const nextImage = () => {
    setActiveImageIndex((prev) => (prev + 1) % product.images.length);
  };

  const prevImage = () => {
    setActiveImageIndex((prev) => (prev - 1 + product.images.length) % product.images.length);
  };

  return (
    <div className={`fixed inset-0 z-[100] transition-opacity duration-500 flex items-center justify-center p-4 sm:p-6 ${mounted ? 'opacity-100' : 'opacity-0'}`} role="dialog" aria-modal="true">
      {/* Backdrop */}
      <div className="absolute inset-0 bg-brand-black/90 backdrop-blur-md" onClick={onClose}></div>

      <div className={`relative bg-white w-full max-w-5xl overflow-hidden shadow-[0_0_50px_rgba(0,0,0,0.5)] transition-all duration-700 ease-out rounded-[2rem] ${mounted ? 'scale-100 translate-y-0 opacity-100' : 'scale-95 translate-y-12 opacity-0'}`}>
        
        <button
          type="button"
          className="absolute top-6 right-6 z-20 p-2 text-brand-black hover:text-brand-gold transition-colors focus:outline-none bg-white/80 backdrop-blur rounded-full shadow-lg"
          onClick={onClose}
        >
          <X size={20} />
        </button>

        <div 
          ref={scrollContainerRef}
          className="flex flex-col md:flex-row h-full max-h-[85vh] overflow-y-auto scroll-smooth"
        >
          {/* Image Gallery Section */}
          <div className="md:w-3/5 relative bg-gray-50 flex flex-col">
            <div className="relative flex-1 overflow-hidden min-h-[400px]">
              <img 
                src={product.images[activeImageIndex]} 
                alt={product.name} 
                className="w-full h-full object-cover transition-all duration-700"
              />
              
              {/* Navigation Arrows */}
              {product.images.length > 1 && (
                <>
                  <button onClick={prevImage} className="absolute left-4 top-1/2 -translate-y-1/2 p-3 bg-white/80 backdrop-blur-sm rounded-full shadow-lg hover:bg-brand-gold hover:text-white transition-all">
                    <ChevronLeft size={20} />
                  </button>
                  <button onClick={nextImage} className="absolute right-4 top-1/2 -translate-y-1/2 p-3 bg-white/80 backdrop-blur-sm rounded-full shadow-lg hover:bg-brand-gold hover:text-white transition-all">
                    <ChevronRight size={20} />
                  </button>
                </>
              )}
            </div>

            {/* Thumbnail Navigation */}
            <div className="p-4 bg-white/50 backdrop-blur-sm border-t border-gray-100 flex justify-center gap-3">
              {product.images.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveImageIndex(idx)}
                  className={`w-14 h-14 rounded-lg overflow-hidden border-2 transition-all ${activeImageIndex === idx ? 'border-brand-gold scale-110 shadow-md' : 'border-transparent opacity-60 hover:opacity-100'}`}
                >
                  <img src={img} alt="" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          </div>
          
          {/* Product Details Section */}
          <div className="md:w-2/5 p-8 md:p-12 flex flex-col">
            <div className="modal-reveal opacity-0 translate-y-10 transition-all duration-700 delay-100">
              <span className="text-brand-gold text-[10px] font-bold tracking-[0.4em] uppercase mb-4 block">{product.category}</span>
              <h3 className="text-3xl font-serif font-bold text-brand-black mb-4">{product.name}</h3>
              <p className="text-2xl text-brand-gold font-light mb-8 tracking-tighter">${product.price.toFixed(2)}</p>
            </div>
            
            <div className="mb-10 modal-reveal opacity-0 translate-y-10 transition-all duration-700 delay-200">
               <h4 className="text-[10px] font-bold text-brand-black uppercase tracking-[0.2em] mb-3">Manifesto</h4>
               <p className="text-sm text-gray-500 leading-relaxed font-light">{product.description}</p>
            </div>

            {/* Selection Area */}
            <div className="space-y-8 mb-10 modal-reveal opacity-0 translate-y-10 transition-all duration-700 delay-300">
              {/* Color */}
              <div>
                <span className="text-[10px] font-bold text-brand-black uppercase tracking-[0.2em] block mb-4">Palette Selection</span>
                <div className="flex flex-wrap gap-2">
                  {product.colors.map(c => (
                     <button
                        key={c}
                        onClick={() => setSelectedColor(c)}
                        className={`px-4 py-2 text-[10px] font-bold uppercase tracking-widest border transition-all duration-300 rounded-full ${selectedColor === c ? 'bg-brand-black text-white border-brand-black scale-105 shadow-md' : 'text-gray-400 border-gray-100 hover:border-brand-gold hover:text-brand-gold'}`}
                     >
                       {c}
                     </button>
                  ))}
                </div>
              </div>

              {/* Size */}
              <div>
                <span className="text-[10px] font-bold text-brand-black uppercase tracking-[0.2em] block mb-4">Silhouette Scale</span>
                <div className="flex flex-wrap gap-2">
                   {product.sizes.map(s => (
                     <button
                        key={s}
                        onClick={() => setSelectedSize(s)}
                        className={`w-10 h-10 flex items-center justify-center text-[10px] font-bold border transition-all duration-300 rounded-lg ${selectedSize === s ? 'bg-brand-black text-white border-brand-black scale-105 shadow-md' : 'text-gray-400 border-gray-100 hover:border-brand-gold hover:text-brand-gold'}`}
                     >
                       {s}
                     </button>
                  ))}
                </div>
              </div>
            </div>

            {error && <p className="text-red-500 text-[10px] font-bold uppercase tracking-widest mb-6 animate-pulse bg-red-50 p-2 text-center rounded-lg">{error}</p>}

            <div className="mt-auto modal-reveal opacity-0 translate-y-10 transition-all duration-700 delay-400">
              <button
                onClick={handleAddToCart}
                className="group w-full bg-brand-black text-white py-5 px-8 flex items-center justify-center text-xs font-bold uppercase tracking-[0.3em] hover:bg-brand-gold transition-all duration-500 transform hover:scale-[1.02] rounded-2xl shadow-xl"
              >
                <ShoppingBag size={18} className="mr-3 group-hover:rotate-12 transition-transform" /> 
                Secure Selection
              </button>

              <button 
                onClick={() => { onClose(); window.location.hash = `#/product/${product.id}`; }} 
                className="w-full flex items-center justify-center text-[10px] font-bold uppercase tracking-[0.4em] text-gray-400 hover:text-brand-black transition-colors py-6 mt-2"
              >
                Archive Specification <ArrowRight size={14} className="ml-2" />
              </button>
            </div>

          </div>
        </div>
      </div>
      
      {/* Styles for internal reveals */}
      <style>{`
        .modal-reveal {
          opacity: 0;
          transform: translateY(20px);
          transition: all 0.7s cubic-bezier(0.16, 1, 0.3, 1);
        }
        .modal-reveal.active {
          opacity: 1;
          transform: translateY(0);
        }
      `}</style>
    </div>
  );
};

export default QuickViewModal;