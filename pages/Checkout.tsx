import React, { useState } from 'react';
import { useCart } from '../context/CartContext';
import { useShop } from '../context/ShopContext';
import { SHIPPING_COST } from '../constants';
import { UserDetails } from '../types';
import { MessageCircle, Lock } from 'lucide-react';

const Checkout: React.FC = () => {
  const { cart, cartTotal, clearCart } = useCart();
  const { whatsappNumber } = useShop(); // Get dynamic number
  const [details, setDetails] = useState<UserDetails>({
    name: '',
    phone: '',
    address: ''
  });

  const finalTotal = cartTotal + SHIPPING_COST;

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setDetails(prev => ({ ...prev, [name]: value }));
  };

  const handleWhatsAppOrder = (e: React.FormEvent) => {
    e.preventDefault();

    // Construct Message
    let message = `*New Order Request - ZeeLux World*\n\n`;
    message += `*Customer Details:*\n`;
    message += `Name: ${details.name}\n`;
    message += `Phone: ${details.phone}\n`;
    message += `Address: ${details.address}\n\n`;
    
    message += `*Order Items:*\n`;
    cart.forEach((item, index) => {
      message += `${index + 1}. ${item.name} (Size: ${item.selectedSize}, Color: ${item.selectedColor}) x${item.quantity} - $${(item.price * item.quantity).toFixed(2)}\n`;
    });

    message += `\n*Subtotal:* $${cartTotal.toFixed(2)}\n`;
    message += `*Shipping:* $${SHIPPING_COST.toFixed(2)}\n`;
    message += `*Total:* $${finalTotal.toFixed(2)}\n\n`;
    message += `Please confirm this order.`;

    // Encode and Open WhatsApp
    const encodedMessage = encodeURIComponent(message);
    const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodedMessage}`;
    
    // In a real app, you might want to save the order to backend here before redirecting.
    // For this demo, we assume the click handles it.
    
    window.open(whatsappUrl, '_blank');
    
    // Optional: Clear cart after successful "order" intent? 
    // Usually better to wait for confirmation, but for this specific flow:
    // clearCart(); 
  };

  if (cart.length === 0) {
     return <div className="py-20 text-center">Your cart is empty.</div>;
  }

  return (
    <div className="bg-gray-50 min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="font-serif text-3xl font-bold text-brand-black mb-8 text-center">Secure Checkout</h1>
        
        <div className="lg:grid lg:grid-cols-2 lg:gap-x-12 xl:gap-x-16">
          {/* Form */}
          <div className="bg-white p-8 rounded-lg shadow-sm mb-8 lg:mb-0">
            <h2 className="text-lg font-medium text-gray-900 mb-6 font-serif border-b pb-2">Shipping Information</h2>
            <form onSubmit={handleWhatsAppOrder}>
              <div className="space-y-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-gray-700">Full Name</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    required
                    value={details.name}
                    onChange={handleChange}
                    className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-brand-gold focus:border-brand-gold sm:text-sm p-3 border"
                    placeholder="Jane Doe"
                  />
                </div>

                <div>
                  <label htmlFor="phone" className="block text-sm font-medium text-gray-700">Phone Number</label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    required
                    value={details.phone}
                    onChange={handleChange}
                    className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-brand-gold focus:border-brand-gold sm:text-sm p-3 border"
                    placeholder="+1 (555) 000-0000"
                  />
                </div>

                <div>
                  <label htmlFor="address" className="block text-sm font-medium text-gray-700">Shipping Address</label>
                  <textarea
                    id="address"
                    name="address"
                    rows={3}
                    required
                    value={details.address}
                    onChange={handleChange}
                    className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-brand-gold focus:border-brand-gold sm:text-sm p-3 border"
                    placeholder="123 Fashion Ave, New York, NY 10001"
                  />
                </div>
              </div>

              <div className="mt-8">
                 <button
                  type="submit"
                  className="w-full flex items-center justify-center bg-[#25D366] hover:bg-[#128C7E] text-white px-6 py-4 rounded-md text-base font-medium shadow-md transition-colors"
                >
                  <MessageCircle className="mr-2" size={24} /> Complete Order via WhatsApp
                </button>
                <p className="text-xs text-gray-500 mt-4 text-center flex items-center justify-center">
                  <Lock size={12} className="mr-1" /> No payment required on this site. You will chat directly with our sales team.
                </p>
              </div>
            </form>
          </div>

          {/* Summary */}
          <div className="bg-white p-8 rounded-lg shadow-sm h-fit">
            <h2 className="text-lg font-medium text-gray-900 mb-6 font-serif border-b pb-2">Order Summary</h2>
            <ul className="divide-y divide-gray-200 mb-6">
              {cart.map((item) => (
                <li key={item.cartId} className="flex py-4">
                  <div className="h-16 w-16 flex-shrink-0 overflow-hidden rounded-md border border-gray-200">
                    <img src={item.images[0]} alt={item.name} className="h-full w-full object-cover object-center" />
                  </div>
                  <div className="ml-4 flex flex-1 flex-col">
                    <div>
                      <div className="flex justify-between text-base font-medium text-gray-900">
                        <h3>{item.name}</h3>
                        <p className="ml-4">${(item.price * item.quantity).toFixed(2)}</p>
                      </div>
                      <p className="mt-1 text-sm text-gray-500">{item.selectedSize} | {item.selectedColor}</p>
                    </div>
                    <div className="flex flex-1 items-end justify-between text-sm">
                      <p className="text-gray-500">Qty {item.quantity}</p>
                    </div>
                  </div>
                </li>
              ))}
            </ul>

            <dl className="space-y-4 border-t border-gray-200 pt-6">
              <div className="flex items-center justify-between">
                <dt className="text-sm text-gray-600">Subtotal</dt>
                <dd className="text-sm font-medium text-gray-900">${cartTotal.toFixed(2)}</dd>
              </div>
              <div className="flex items-center justify-between">
                <dt className="text-sm text-gray-600">Shipping</dt>
                <dd className="text-sm font-medium text-gray-900">${SHIPPING_COST.toFixed(2)}</dd>
              </div>
              <div className="flex items-center justify-between border-t border-gray-200 pt-4">
                <dt className="text-base font-medium text-gray-900">Order Total</dt>
                <dd className="text-base font-medium text-brand-gold">${finalTotal.toFixed(2)}</dd>
              </div>
            </dl>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;