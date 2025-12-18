import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { Product } from '../types';
import { PRODUCTS as INITIAL_PRODUCTS, WHATSAPP_NUMBER as INITIAL_NUMBER } from '../constants';

interface ShopContextType {
  products: Product[];
  whatsappNumber: string;
  addProduct: (product: Product) => void;
  removeProduct: (id: string) => void;
  updateWhatsappNumber: (number: string) => void;
  resetToDefaults: () => void;
}

const ShopContext = createContext<ShopContextType | undefined>(undefined);

export const ShopProvider = ({ children }: { children: ReactNode }) => {
  const [products, setProducts] = useState<Product[]>([]);
  const [whatsappNumber, setWhatsappNumber] = useState<string>(INITIAL_NUMBER);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    // Load from local storage or fall back to constants
    const savedProducts = localStorage.getItem('zeelux_products');
    const savedNumber = localStorage.getItem('zeelux_whatsapp');

    if (savedProducts) {
      setProducts(JSON.parse(savedProducts));
    } else {
      setProducts(INITIAL_PRODUCTS);
    }

    if (savedNumber) {
      setWhatsappNumber(savedNumber);
    }

    setIsLoaded(true);
  }, []);

  useEffect(() => {
    if (isLoaded) {
      localStorage.setItem('zeelux_products', JSON.stringify(products));
    }
  }, [products, isLoaded]);

  useEffect(() => {
    if (isLoaded) {
      localStorage.setItem('zeelux_whatsapp', whatsappNumber);
    }
  }, [whatsappNumber, isLoaded]);

  const addProduct = (product: Product) => {
    setProducts((prev) => [product, ...prev]);
  };

  const removeProduct = (id: string) => {
    setProducts((prev) => prev.filter((p) => p.id !== id));
  };

  const updateWhatsappNumber = (number: string) => {
    setWhatsappNumber(number);
  };

  const resetToDefaults = () => {
    setProducts(INITIAL_PRODUCTS);
    setWhatsappNumber(INITIAL_NUMBER);
    localStorage.removeItem('zeelux_products');
    localStorage.removeItem('zeelux_whatsapp');
  };

  return (
    <ShopContext.Provider value={{ products, whatsappNumber, addProduct, removeProduct, updateWhatsappNumber, resetToDefaults }}>
      {children}
    </ShopContext.Provider>
  );
};

export const useShop = () => {
  const context = useContext(ShopContext);
  if (context === undefined) {
    throw new Error('useShop must be used within a ShopProvider');
  }
  return context;
};