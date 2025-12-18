import React from 'react';
import { Link } from 'react-router-dom';
import { Product } from '../types';
import { Eye, Plus } from 'lucide-react';

interface ProductCardProps {
  product: Product;
  onQuickView?: (product: Product) => void;
}

const ProductCard: React.FC<ProductCardProps> = ({ product, onQuickView }) => {
  return (
    <div className="group relative flex flex-col h-full bg-white transition-all duration-500 hover:-translate-y-2">
      <div className="aspect-[3/4] w-full overflow-hidden bg-gray-50 relative rounded-2xl shadow-sm">
        <img
          src={product.images[0]}
          alt={product.name}
          className="h-full w-full object-cover object-center transition-transform duration-[2s] cubic-bezier(0.16, 1, 0.3, 1) group-hover:scale-110"
        />
        
        {/* Quick View / View Details Overlay */}
        <div className="absolute inset-0 bg-black/0 group-hover:bg-brand-black/20 transition-all duration-500 pointer-events-none" />
        
        {/* Buttons Container */}
        <div className="absolute bottom-6 left-0 right-0 px-6 opacity-0 group-hover:opacity-100 transition-all duration-500 flex flex-col gap-3 translate-y-6 group-hover:translate-y-0">
           {onQuickView && (
            <button
              onClick={(e) => {
                e.preventDefault();
                onQuickView(product);
              }}
              className="w-full bg-white text-brand-black text-center py-3 text-xs font-bold uppercase tracking-[0.2em] hover:bg-brand-gold hover:text-white transition-all duration-300 shadow-xl flex items-center justify-center rounded-lg"
            >
              <Eye size={14} className="mr-2" /> Quick View
            </button>
           )}
          
          <Link
            to={`/product/${product.id}`}
            className="block w-full bg-brand-black text-white text-center py-3 text-xs font-bold uppercase tracking-[0.2em] hover:bg-brand-gold transition-all duration-300 shadow-xl rounded-lg"
          >
            View Details
          </Link>
        </div>
        
        {/* Price Tag Overlay (Small) */}
        <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-1 text-[10px] font-bold tracking-widest text-brand-black uppercase shadow-sm rounded-full">
          ${product.price.toFixed(0)}
        </div>
      </div>
      
      <div className="mt-6 flex flex-col flex-1 text-center">
        <h3 className="text-sm font-semibold text-brand-black tracking-widest uppercase mb-1">
          <Link to={`/product/${product.id}`} className="hover:text-brand-gold transition-colors">
            {product.name}
          </Link>
        </h3>
        <p className="text-[10px] text-gray-400 font-bold uppercase tracking-[0.3em] mb-2">{product.category}</p>
        <div className="w-8 h-0.5 bg-brand-gold mx-auto group-hover:w-16 transition-all duration-500" />
      </div>
    </div>
  );
};

export default ProductCard;