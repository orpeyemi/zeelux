import React, { useState } from 'react';
import { useShop } from '../context/ShopContext';
import { Product } from '../types';
import { COLLECTIONS } from '../constants';
import { Trash2, Plus, Save, RotateCcw, Lock, LogOut } from 'lucide-react';

const Admin: React.FC = () => {
  const { products, whatsappNumber, addProduct, removeProduct, updateWhatsappNumber, resetToDefaults } = useShop();
  
  // Auth State
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [password, setPassword] = useState('');
  const [authError, setAuthError] = useState('');

  // Dashboard State
  const [newProduct, setNewProduct] = useState<Partial<Product>>({
    name: '',
    price: 0,
    description: '',
    category: '',
    collectionId: '',
    images: [''],
    sizes: [],
    colors: []
  });

  const [formError, setFormError] = useState('');
  const [newWaNumber, setNewWaNumber] = useState(whatsappNumber);

  // Auth Handlers
  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (password === 'admin123') { // Simple hardcoded password for demo
      setIsAuthenticated(true);
      setAuthError('');
      // Sync local state with context when logging in
      setNewWaNumber(whatsappNumber);
    } else {
      setAuthError('Incorrect password. Try "admin123"');
    }
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    setPassword('');
  };

  // Form Handlers
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setNewProduct(prev => ({ ...prev, [name]: name === 'price' ? parseFloat(value) : value }));
  };

  const handleArrayInput = (name: 'sizes' | 'colors', value: string) => {
    setNewProduct(prev => ({ ...prev, [name]: value.split(',').map(s => s.trim()) }));
  };

  const handleImageInput = (value: string) => {
      setNewProduct(prev => ({ ...prev, images: [value] }));
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newProduct.name || !newProduct.price || !newProduct.collectionId) {
      setFormError("Name, Price and Collection are required.");
      return;
    }

    const productToAdd: Product = {
      id: `p-${Date.now()}`,
      name: newProduct.name!,
      price: newProduct.price!,
      description: newProduct.description || '',
      category: newProduct.category || 'General',
      collectionId: newProduct.collectionId!,
      images: newProduct.images || ['https://via.placeholder.com/600x800'],
      sizes: newProduct.sizes?.length ? newProduct.sizes : ['S', 'M', 'L'],
      colors: newProduct.colors?.length ? newProduct.colors : ['Black'],
      dateAdded: new Date().toISOString()
    };

    addProduct(productToAdd);
    // Reset Form
    setNewProduct({
      name: '',
      price: 0,
      description: '',
      category: '',
      collectionId: '',
      images: [''],
      sizes: [],
      colors: []
    });
    setFormError('');
  };

  const handleSaveSettings = () => {
    updateWhatsappNumber(newWaNumber);
    alert('Settings Saved!');
  };

  // Login View
  if (!isAuthenticated) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
        <div className="max-w-md w-full bg-white rounded-lg shadow-lg p-8">
          <div className="text-center mb-8">
            <div className="mx-auto flex items-center justify-center h-12 w-12 rounded-full bg-brand-gold/10 mb-4">
              <Lock className="h-6 w-6 text-brand-gold" />
            </div>
            <h1 className="font-serif text-2xl font-bold text-brand-black">Admin Access</h1>
            <p className="text-gray-500 text-sm mt-2">Please enter your credentials to manage the store.</p>
          </div>
          <form onSubmit={handleLogin} className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-700">Password</label>
              <input 
                type="password" 
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-brand-gold focus:border-brand-gold sm:text-sm"
                placeholder="Enter password"
              />
              {authError && <p className="mt-2 text-sm text-red-600">{authError}</p>}
            </div>
            <button
              type="submit"
              className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-brand-black hover:bg-gray-800 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-brand-gold transition-colors"
            >
              Access Dashboard
            </button>
          </form>
          <div className="mt-6 text-center">
              <span className="text-xs text-gray-400 bg-gray-100 px-2 py-1 rounded">Hint: admin123</span>
          </div>
        </div>
      </div>
    );
  }

  // Dashboard View
  return (
    <div className="min-h-screen bg-gray-50 pt-8 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-serif font-bold text-brand-black">Admin Dashboard</h1>
          <button 
            onClick={handleLogout}
            className="flex items-center px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md hover:bg-gray-50 transition-colors"
          >
            <LogOut size={16} className="mr-2" /> Logout
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Left Column: Settings & Add Product */}
          <div className="space-y-8">
            
            {/* Settings Card */}
            <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100">
              <h2 className="text-lg font-bold mb-4 font-serif">Store Settings</h2>
              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700 mb-1">WhatsApp Number</label>
                <input 
                  type="text" 
                  value={newWaNumber}
                  onChange={(e) => setNewWaNumber(e.target.value)}
                  className="w-full p-2 border border-gray-300 rounded focus:ring-brand-gold focus:border-brand-gold"
                />
                <p className="text-xs text-gray-500 mt-1">Format: 15550123456 (No + or spaces)</p>
              </div>
              <div className="flex space-x-2">
                <button onClick={handleSaveSettings} className="flex-1 bg-brand-gold text-white py-2 rounded hover:bg-yellow-600 transition-colors flex items-center justify-center font-medium text-sm">
                    <Save size={16} className="mr-2"/> Save Changes
                </button>
                <button onClick={resetToDefaults} className="bg-gray-100 text-gray-600 py-2 px-4 rounded hover:bg-gray-200 transition-colors" title="Reset All Data to Default">
                    <RotateCcw size={16}/>
                </button>
              </div>
            </div>

            {/* Add Product Form */}
            <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100">
              <h2 className="text-lg font-bold mb-4 font-serif">Add New Product</h2>
              {formError && <p className="text-red-500 text-sm mb-2 bg-red-50 p-2 rounded">{formError}</p>}
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-xs font-medium text-gray-700">Product Name</label>
                  <input name="name" value={newProduct.name} onChange={handleInputChange} className="w-full p-2 border border-gray-300 rounded mt-1 focus:ring-brand-gold focus:border-brand-gold" />
                </div>
                <div className="flex gap-4">
                   <div className="flex-1">
                      <label className="block text-xs font-medium text-gray-700">Price ($)</label>
                      <input type="number" name="price" value={newProduct.price} onChange={handleInputChange} className="w-full p-2 border border-gray-300 rounded mt-1 focus:ring-brand-gold focus:border-brand-gold" />
                   </div>
                   <div className="flex-1">
                      <label className="block text-xs font-medium text-gray-700">Category</label>
                      <input name="category" value={newProduct.category} onChange={handleInputChange} className="w-full p-2 border border-gray-300 rounded mt-1 focus:ring-brand-gold focus:border-brand-gold" placeholder="e.g. Hoodies" />
                   </div>
                </div>
                <div>
                   <label className="block text-xs font-medium text-gray-700">Collection</label>
                   <select name="collectionId" value={newProduct.collectionId} onChange={handleInputChange} className="w-full p-2 border border-gray-300 rounded mt-1 focus:ring-brand-gold focus:border-brand-gold">
                      <option value="">Select Collection</option>
                      {COLLECTIONS.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
                   </select>
                </div>
                <div>
                  <label className="block text-xs font-medium text-gray-700">Image URL</label>
                  <input value={newProduct.images?.[0] || ''} onChange={(e) => handleImageInput(e.target.value)} className="w-full p-2 border border-gray-300 rounded mt-1 focus:ring-brand-gold focus:border-brand-gold" placeholder="https://..." />
                </div>
                <div>
                  <label className="block text-xs font-medium text-gray-700">Description</label>
                  <textarea name="description" value={newProduct.description} onChange={handleInputChange} className="w-full p-2 border border-gray-300 rounded mt-1 focus:ring-brand-gold focus:border-brand-gold" rows={2} />
                </div>
                <div>
                   <label className="block text-xs font-medium text-gray-700">Sizes (comma separated)</label>
                   <input value={newProduct.sizes?.join(', ')} onChange={(e) => handleArrayInput('sizes', e.target.value)} className="w-full p-2 border border-gray-300 rounded mt-1 focus:ring-brand-gold focus:border-brand-gold" placeholder="S, M, L" />
                </div>
                <div>
                   <label className="block text-xs font-medium text-gray-700">Colors (comma separated)</label>
                   <input value={newProduct.colors?.join(', ')} onChange={(e) => handleArrayInput('colors', e.target.value)} className="w-full p-2 border border-gray-300 rounded mt-1 focus:ring-brand-gold focus:border-brand-gold" placeholder="Red, Blue" />
                </div>
                <button type="submit" className="w-full bg-brand-black text-white py-2 rounded hover:bg-gray-800 transition-colors flex items-center justify-center font-medium text-sm">
                   <Plus size={16} className="mr-2" /> Add Product
                </button>
              </form>
            </div>
          </div>

          {/* Right Column: Product List */}
          <div className="lg:col-span-2 bg-white p-6 rounded-lg shadow-sm border border-gray-100">
             <div className="flex justify-between items-center mb-4">
               <h2 className="text-lg font-bold font-serif">Current Inventory</h2>
               <span className="bg-gray-100 text-gray-600 py-1 px-3 rounded-full text-xs font-medium">{products.length} Items</span>
             </div>
             
             <div className="overflow-hidden border border-gray-200 rounded-lg">
                <table className="min-w-full divide-y divide-gray-200">
                   <thead className="bg-gray-50">
                      <tr>
                         <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Product</th>
                         <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Price</th>
                         <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider hidden sm:table-cell">Collection</th>
                         <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                      </tr>
                   </thead>
                   <tbody className="bg-white divide-y divide-gray-200">
                      {products.map(product => (
                         <tr key={product.id} className="hover:bg-gray-50 transition-colors">
                            <td className="px-6 py-4 whitespace-nowrap">
                               <div className="flex items-center">
                                  <div className="h-10 w-10 flex-shrink-0">
                                     <img className="h-10 w-10 rounded object-cover" src={product.images[0]} alt="" />
                                  </div>
                                  <div className="ml-4">
                                     <div className="text-sm font-medium text-gray-900">{product.name}</div>
                                     <div className="text-xs text-gray-500">{product.category}</div>
                                  </div>
                               </div>
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">${product.price.toFixed(2)}</td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 hidden sm:table-cell">{COLLECTIONS.find(c => c.id === product.collectionId)?.name}</td>
                            <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                               <button 
                                onClick={() => {
                                  if(window.confirm('Are you sure you want to remove this product?')) {
                                    removeProduct(product.id);
                                  }
                                }} 
                                className="text-red-600 hover:text-red-900 bg-red-50 p-2 rounded-full hover:bg-red-100 transition-colors"
                                title="Remove Product"
                               >
                                  <Trash2 size={16} />
                               </button>
                            </td>
                         </tr>
                      ))}
                   </tbody>
                </table>
             </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Admin;