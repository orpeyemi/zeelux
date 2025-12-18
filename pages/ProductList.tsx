import React, { useState, useMemo, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { COLLECTIONS } from '../constants';
import { useShop } from '../context/ShopContext';
import { Product } from '../types';
import ProductCard from '../components/ProductCard';
import QuickViewModal from '../components/QuickViewModal';
import { SlidersHorizontal } from 'lucide-react';
import { useScrollReveal } from '../hooks/useScrollReveal';

type SortOption = 'newest' | 'price-asc' | 'price-desc';

const ProductList: React.FC = () => {
  useScrollReveal();
  const { collectionId } = useParams<{ collectionId: string }>();
  const { products } = useShop();
  const [sortOption, setSortOption] = useState<SortOption>('newest');
  
  // Quick View State
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [isQuickViewOpen, setIsQuickViewOpen] = useState(false);

  // Identify Collection Name
  const collection = COLLECTIONS.find(c => c.id === collectionId);
  const pageTitle = collection ? collection.name : (collectionId === 'all' ? 'All Pieces' : 'Archive');
  const pageDesc = collection ? collection.description : "An curated assembly of our finest architectural silhouettes.";

  // Filter Products
  const filteredProducts = useMemo(() => {
    let prods = collectionId === 'all' 
      ? products 
      : products.filter(p => p.collectionId === collectionId);

    // Sorting Logic
    return [...prods].sort((a, b) => {
      switch (sortOption) {
        case 'price-asc':
          return a.price - b.price;
        case 'price-desc':
          return b.price - a.price;
        case 'newest':
        default:
          return new Date(b.dateAdded).getTime() - new Date(a.dateAdded).getTime();
      }
    });
  }, [collectionId, sortOption, products]);

  const handleQuickView = (product: Product) => {
    setSelectedProduct(product);
    setIsQuickViewOpen(true);
  };

  const closeQuickView = () => {
    setIsQuickViewOpen(false);
    setTimeout(() => setSelectedProduct(null), 300);
  };

  return (
    <div className="bg-white min-h-screen">
      {/* Header */}
      <div className="bg-brand-gray/40 py-24 md:py-32 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center animate-fade-in-up">
          <span className="text-brand-gold text-xs font-bold tracking-[0.4em] uppercase mb-4 block">Exhibition</span>
          <h1 className="font-serif text-5xl md:text-7xl font-bold text-brand-black mb-8">{pageTitle}</h1>
          <p className="text-gray-500 max-w-2xl mx-auto text-xl font-light leading-relaxed">{pageDesc}</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Toolbar */}
        <div className="flex flex-col sm:flex-row justify-between items-center mb-16 border-b border-gray-100 pb-8 reveal">
          <p className="text-xs font-bold tracking-widest text-gray-400 uppercase mb-6 sm:mb-0">
            Catalog / <span className="text-brand-black">{filteredProducts.length} Silhouettes Found</span>
          </p>
          
          <div className="flex items-center space-x-6">
            <div className="flex items-center text-xs font-bold tracking-widest text-gray-500 uppercase">
              <SlidersHorizontal size={14} className="mr-3 text-brand-gold" />
              <span>Arrange:</span>
            </div>
            <select 
              value={sortOption}
              onChange={(e) => setSortOption(e.target.value as SortOption)}
              className="border-none bg-transparent text-xs font-bold tracking-widest text-brand-black focus:ring-0 cursor-pointer uppercase hover:text-brand-gold transition-colors"
            >
              <option value="newest">Recent Arrivals</option>
              <option value="price-asc">Price (Ascending)</option>
              <option value="price-desc">Price (Descending)</option>
            </select>
          </div>
        </div>

        {/* Product Grid */}
        {filteredProducts.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-y-20 gap-x-10">
            {filteredProducts.map((product, idx) => (
              <div 
                key={product.id} 
                className="reveal" 
                style={{ transitionDelay: `${0.05 * (idx % 4)}s` }}
              >
                <ProductCard 
                  product={product} 
                  onQuickView={handleQuickView}
                />
              </div>
            ))}
          </div>
        ) : (
          <div className="py-40 text-center reveal">
            <p className="text-gray-400 font-serif italic text-2xl">The collection is currently evolving.</p>
          </div>
        )}
      </div>

      {/* Quick View Modal */}
      {selectedProduct && (
        <QuickViewModal 
          product={selectedProduct} 
          isOpen={isQuickViewOpen} 
          onClose={closeQuickView} 
        />
      )}
    </div>
  );
};

export default ProductList;