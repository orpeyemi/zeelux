export interface Product {
  id: string;
  name: string;
  price: number;
  description: string;
  category: string;
  collectionId: string;
  images: string[];
  sizes: string[];
  colors: string[];
  dateAdded: string; // ISO date string for sorting
}

export interface Collection {
  id: string;
  name: string;
  description: string;
  image: string;
  tagline: string;
}

export interface CartItem extends Product {
  selectedSize: string;
  selectedColor: string;
  quantity: number;
  cartId: string; // Unique ID for cart item (product + variants)
}

export interface UserDetails {
  name: string;
  phone: string;
  address: string;
}