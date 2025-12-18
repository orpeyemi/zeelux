import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ShoppingBag, Menu, X } from 'lucide-react';
import { useCart } from '../context/CartContext';

const Navbar: React.FC = () => {
  const { cartCount } = useCart();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

  const isActive = (path: string) => location.pathname === path;

  return (
    <nav className="sticky top-0 z-50 bg-white border-b border-gray-100 transition-all duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          
          {/* Logo - Left aligned as per screenshot */}
          <div className="flex-1 flex items-center">
            <Link to="/" className="font-serif text-xl md:text-2xl font-bold tracking-[0.2em] text-brand-black hover:text-brand-gold transition-colors uppercase">
              ZEELUX
            </Link>
          </div>

          {/* Navigation - Center aligned as per screenshot */}
          <div className="hidden md:flex flex-1 justify-center items-center space-x-10">
            <Link 
              to="/" 
              className={`text-[10px] font-bold tracking-[0.3em] transition-colors ${isActive('/') ? 'text-brand-gold' : 'text-gray-400 hover:text-brand-black'}`}
            >
              HOME
            </Link>
            <Link 
              to="/collections" 
              className={`text-[10px] font-bold tracking-[0.3em] transition-colors ${isActive('/collections') ? 'text-brand-gold' : 'text-gray-400 hover:text-brand-black'}`}
            >
              COLLECTIONS
            </Link>
            <Link 
              to="/collections/all/products" 
              className={`text-[10px] font-bold tracking-[0.3em] transition-colors ${isActive('/collections/all/products') ? 'text-brand-gold' : 'text-gray-400 hover:text-brand-black'}`}
            >
              SHOP ALL
            </Link>
          </div>

          {/* Cart - Right aligned as per screenshot */}
          <div className="flex-1 flex items-center justify-end">
            <Link to="/cart" className="group relative p-2 text-brand-black hover:text-brand-gold transition-colors">
              <ShoppingBag size={22} strokeWidth={1.5} />
              {cartCount > 0 && (
                <span className="absolute top-0 right-0 inline-flex items-center justify-center px-1.5 py-0.5 text-[10px] font-bold leading-none text-white transform translate-x-1/4 -translate-y-1/4 bg-brand-gold rounded-full">
                  {cartCount}
                </span>
              )}
            </Link>
            
            {/* Mobile Menu Button */}
            <button
              onClick={toggleMenu}
              className="ml-4 md:hidden text-brand-black hover:text-brand-gold focus:outline-none"
              aria-label="Toggle menu"
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      <div className={`md:hidden ${isMenuOpen ? 'block' : 'hidden'} bg-white border-b border-gray-100`}>
        <div className="px-2 pt-2 pb-6 space-y-1 sm:px-3 text-center">
          <Link 
            to="/" 
            className="block px-3 py-4 text-[10px] font-bold tracking-[0.3em] text-gray-700 hover:text-brand-gold"
            onClick={() => setIsMenuOpen(false)}
          >
            HOME
          </Link>
          <Link 
            to="/collections" 
            className="block px-3 py-4 text-[10px] font-bold tracking-[0.3em] text-gray-700 hover:text-brand-gold"
            onClick={() => setIsMenuOpen(false)}
          >
            COLLECTIONS
          </Link>
          <Link 
            to="/collections/all/products" 
            className="block px-3 py-4 text-[10px] font-bold tracking-[0.3em] text-gray-700 hover:text-brand-gold"
            onClick={() => setIsMenuOpen(false)}
          >
            SHOP ALL
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;