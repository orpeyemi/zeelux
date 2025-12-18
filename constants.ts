import { Collection, Product } from './types';

export const WHATSAPP_NUMBER = "15550123456"; // Replace with actual number
export const SHIPPING_COST = 5.00;

export const COLLECTIONS: Collection[] = [
  {
    id: 'urban-street',
    name: "Urban Street",
    description: "Bold looks for the city streets. Hoodies, oversized tees, and statement pieces.",
    tagline: "Own the City",
    image: "https://images.unsplash.com/photo-1523398002811-999ca8dec234?w=800&q=80",
  },
  {
    id: 'denim-cult',
    name: "Denim Cult",
    description: "Premium denim cuts for every silhouette. From vintage washes to modern rips.",
    tagline: "Forever Blue",
    image: "https://images.unsplash.com/photo-1582552938357-32b906df40cb?w=800&q=80",
  },
  {
    id: 'active-luxe',
    name: "Active Luxe",
    description: "Performance meets luxury. Joggers and tracksuits for the modern mover.",
    tagline: "Move in Style",
    image: "https://images.unsplash.com/photo-1483721310020-03333e577078?w=800&q=80",
  },
  {
    id: 'minimalist-basics',
    name: "Minimalist Basics",
    description: "Clean lines and monochromatic tones. The foundation of every wardrobe.",
    tagline: "Simply Essential",
    image: "https://images.unsplash.com/photo-1489987707025-afc232f7ea0f?w=800&q=80",
  }
];

export const PRODUCTS: Product[] = [
  {
    id: 'p1',
    name: "Oversized Essential Hoodie",
    price: 65.00,
    description: "Heavyweight cotton fleece hoodie with a relaxed, dropped-shoulder fit. Kangaroo pocket and ribbed cuffs for maximum comfort.",
    category: "Hoodies",
    collectionId: 'urban-street',
    images: [
      "https://images.unsplash.com/photo-1556905055-8f358a7a47b2?w=800&q=80",
      "https://images.unsplash.com/photo-1578768079052-aa76e52ff62e?w=800&q=80"
    ],
    sizes: ["S", "M", "L", "XL"],
    colors: ["Black", "Grey"],
    dateAdded: "2025-05-01",
  },
  {
    id: 'p2',
    name: "Graphic Box Tee",
    price: 35.00,
    description: "Boxy fit t-shirt featuring our signature branding. Made from 100% organic cotton for a soft touch.",
    category: "T-Shirts",
    collectionId: 'urban-street',
    images: [
      "https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?w=800&q=80"
    ],
    sizes: ["S", "M", "L", "XL"],
    colors: ["Black", "White"],
    dateAdded: "2025-05-10",
  },
  {
    id: 'p3',
    name: "Vintage Wash Denim Jacket",
    price: 120.00,
    description: "Classic trucker jacket silhouette with a vintage wash finish. Brass hardware details and durable stitching.",
    category: "Jackets",
    collectionId: 'denim-cult',
    images: [
      "https://images.unsplash.com/photo-1576871337622-98d48d1cf531?w=800&q=80"
    ],
    sizes: ["S", "M", "L", "XL"],
    colors: ["Light Wash"],
    dateAdded: "2024-11-15",
  },
  {
    id: 'p4',
    name: "Slim Tapered Ripped Jeans",
    price: 85.00,
    description: "Stretch denim jeans with distressed details at the knees. Tapered fit towards the ankle for a modern look.",
    category: "Jeans",
    collectionId: 'denim-cult',
    images: [
      "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=800&q=80"
    ],
    sizes: ["30", "32", "34"],
    colors: ["Light Blue"],
    dateAdded: "2024-12-01",
  },
  {
    id: 'p5',
    name: "Tech Fleece Joggers",
    price: 55.00,
    description: "Engineered for movement. Slim fit joggers with zipper pockets and an elastic waistband.",
    category: "Joggers",
    collectionId: 'active-luxe',
    images: [
      "https://images.unsplash.com/photo-1584865288642-42078afe6942?w=800&q=80"
    ],
    sizes: ["S", "M", "L"],
    colors: ["Black"],
    dateAdded: "2025-01-20",
  },
  {
    id: 'p6',
    name: "Everyday Crew Sweatshirt",
    price: 48.00,
    description: "Soft french terry crewneck. Perfect for layering or lounging.",
    category: "Tops",
    collectionId: 'minimalist-basics',
    images: [
      "https://images.unsplash.com/photo-1614975058789-41316d0e2e9c?w=800&q=80"
    ],
    sizes: ["S", "M", "L"],
    colors: ["Sage"],
    dateAdded: "2025-03-10",
  },
  {
    id: 'p7',
    name: "Luxe Satin Bomber",
    price: 150.00,
    description: "High-shine satin finish with quilted lining. A true statement piece for the modern wardrobe.",
    category: "Jackets",
    collectionId: 'urban-street',
    images: [
      "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=800&q=80"
    ],
    sizes: ["M", "L", "XL"],
    colors: ["Navy", "Emerald"],
    dateAdded: "2025-06-01",
  },
  {
    id: 'p8',
    name: "Architectural Trench Coat",
    price: 210.00,
    description: "Structured silhouette with precise tailoring. Water-resistant fabric for seasonal transitions.",
    category: "Coats",
    collectionId: 'minimalist-basics',
    images: [
      "https://images.unsplash.com/photo-1512436991641-6745cdb1723f?w=800&q=80"
    ],
    sizes: ["S", "M", "L"],
    colors: ["Beige", "Black"],
    dateAdded: "2025-06-05",
  }
];