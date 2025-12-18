import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useShop } from '../context/ShopContext';
import { useCart } from '../context/CartContext';
import ZoomImage from '../components/ZoomImage';
import ProductCard from '../components/ProductCard';
import { Check, ShoppingBag, Truck, ShieldCheck } from 'lucide-react';

const ProductDetail: React.FC = () => {
  const { productId } = useParams<{ productId: string }>();
  const navigate = useNavigate();
  const { products } = useShop();
  const { addToCart } = useCart();
  
  const product = products.find(p => p.id === productId);

  const [selectedSize, setSelectedSize] = useState<string>('');
  const [selectedColor, setSelectedColor] = useState<string>('');
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [error, setError] = useState<string>('');

  if (!product) {
    return <div className="py-20 text-center">Product not found.</div>;
  }

  // Related Products Logic (Same Collection or Same Category, excluding current)
  const relatedProducts = products
    .filter(p => (p.collectionId === product.collectionId || p.category === product.category) && p.id !== product.id)
    .slice(0, 4);

  const handleAddToCart = () => {
    if (!selectedSize) {
      setError('Please select a size.');
      return;
    }
    if (!selectedColor) {
      setError('Please select a color.');
      return;
    }
    setError('');
    addToCart(product, selectedSize, selectedColor);
    navigate('/cart');
  };

  return (
    <div className="bg-white min-h-screen pt-10 pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="lg:grid lg:grid-cols-2 lg:gap-x-12 lg:items-start">
          
          {/* Image Gallery */}
          <div className="flex flex-col-reverse">
            {/* Thumbnail Strip */}
            <div className="hidden mt-6 w-full max-w-2xl mx-auto sm:block lg:max-w-none">
              <div className="grid grid-cols-4 gap-6">
                {product.images.map((img, idx) => (
                  <button
                    key={idx}
                    onClick={() => setActiveImageIndex(idx)}
                    className={`relative h-24 bg-white rounded-xl flex items-center justify-center text-sm font-medium uppercase cursor-pointer hover:bg-gray-50 focus:outline-none overflow-hidden ${activeImageIndex === idx ? 'ring-2 ring-brand-gold' : 'ring-1 ring-transparent'}`}
                  >
                    <span className="absolute inset-0 overflow-hidden">
                      <img src={img} alt="" className="w-full h-full object-cover object-center" />
                    </span>
                    <span className={`absolute inset-0 ring-2 ring-offset-2 ${activeImageIndex === idx ? 'ring-brand-gold' : 'ring-transparent pointer-events-none'}`} aria-hidden="true" />
                  </button>
                ))}
              </div>
            </div>

            {/* Main Image with Zoom */}
            <div className="w-full aspect-[3/4] sm:aspect-[4/5] lg:aspect-[3/4] z-10 overflow-hidden rounded-3xl shadow-lg border border-gray-50">
              <ZoomImage src={product.images[activeImageIndex]} alt={product.name} />
            </div>
          </div>

          {/* Product Info */}
          <div className="mt-10 px-4 sm:px-0 sm:mt-16 lg:mt-0">
            <h1 className="font-serif text-3xl font-bold tracking-tight text-gray-900 mb-2">{product.name}</h1>
            <p className="text-xl font-medium text-gray-500 mb-6">${product.price.toFixed(2)}</p>

            <div className="mt-6">
              <h3 className="sr-only">Description</h3>
              <div className="text-base text-gray-700 space-y-6">
                <p>{product.description}</p>
              </div>
            </div>

            <div className="mt-8 border-t border-gray-200 pt-8">
              {/* Color Selector */}
              <div className="mb-6">
                <h3 className="text-sm font-medium text-gray-900">Color</h3>
                <div className="mt-2 flex items-center space-x-3">
                  {product.colors.map((color) => (
                    <button
                      key={color}
                      onClick={() => { setSelectedColor(color); setError(''); }}
                      className={`relative -m-0.5 flex cursor-pointer items-center justify-center p-0.5 focus:outline-none border rounded-md ${selectedColor === color ? 'border-brand-gold ring-1 ring-brand-gold' : 'border-gray-200 hover:border-gray-300'}`}
                    >
                      <span className="sr-only">{color}</span>
                      <span className="h-8 w-8 bg-gray-100 border border-black border-opacity-10 rounded-sm" />
                      <span className="px-3 py-1 text-sm">{color}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Size Selector */}
              <div className="mb-8">
                <div className="flex justify-between">
                  <h3 className="text-sm font-medium text-gray-900">Size</h3>
                  <a href="#" className="text-sm font-medium text-brand-gold hover:text-brand-black">Size guide</a>
                </div>
                <div className="mt-2 grid grid-cols-4 gap-4 sm:grid-cols-6 lg:grid-cols-4">
                  {product.sizes.map((size) => (
                    <button
                      key={size}
                      onClick={() => { setSelectedSize(size); setError(''); }}
                      className={`group relative flex items-center justify-center py-3 text-sm font-medium uppercase hover:bg-gray-50 focus:outline-none sm:flex-1 cursor-pointer border rounded-lg ${selectedSize === size ? 'border-brand-gold ring-1 ring-brand-gold text-brand-black' : 'border-gray-200 text-gray-900 hover:text-gray-600'}`}
                    >
                      <span>{size}</span>
                    </button>
                  ))}
                </div>
              </div>
              
              {error && <p className="text-red-600 text-sm mb-4">{error}</p>}

              <button
                type="button"
                onClick={handleAddToCart}
                className="flex w-full items-center justify-center bg-brand-black px-8 py-4 text-base font-medium text-white hover:bg-brand-gold transition-colors focus:outline-none focus:ring-2 focus:ring-brand-gold focus:ring-offset-2 rounded-xl"
              >
                <ShoppingBag className="mr-2" size={20} /> Add to Cart
              </button>
              
              {/* Trust Badges */}
              <div className="mt-8 grid grid-cols-2 gap-4 text-center">
                 <div className="flex flex-col items-center p-4 bg-gray-50 rounded-2xl">
                   <Truck className="text-brand-gold mb-2" size={24} />
                   <span className="text-xs font-medium text-gray-600">Fast Shipping</span>
                 </div>
                 <div className="flex flex-col items-center p-4 bg-gray-50 rounded-2xl">
                   <ShieldCheck className="text-brand-gold mb-2" size={24} />
                   <span className="text-xs font-medium text-gray-600">Secure Checkout</span>
                 </div>
              </div>

            </div>
          </div>
        </div>

        {/* You May Also Like Section */}
        {relatedProducts.length > 0 && (
          <div className="mt-24 border-t border-gray-100 pt-16">
            <h2 className="text-2xl font-serif font-bold text-brand-black mb-8 text-center">You May Also Like</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-y-10 gap-x-6">
              {relatedProducts.map(p => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </div>
        )}

      </div>
    </div>
  );
};

export default ProductDetail;