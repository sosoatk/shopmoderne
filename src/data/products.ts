export interface Product {
  id: number;
  name: string;
  price: number;
  originalPrice?: number;
  image: string;
  category: string;
  description: string;
  rating: number;
  reviews: number;
  badge?: string;
}

export const categories = [
  "Tous",
  "Électronique",
  "Mode",
  "Maison",
  "Sport",
  "Accessoires",
];

export const products: Product[] = [
  {
    id: 1,
    name: "Casque Audio Sans Fil Pro",
    price: 149.99,
    originalPrice: 199.99,
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=400&fit=crop",
    category: "Électronique",
    description: "Casque audio premium avec réduction de bruit active, autonomie 30h et son Hi-Fi. Confort optimal grâce aux coussinets en mousse à mémoire de forme.",
    rating: 4.8,
    reviews: 2340,
    badge: "Bestseller",
  },
  {
    id: 2,
    name: "Montre Connectée Elite",
    price: 299.99,
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&h=400&fit=crop",
    category: "Électronique",
    description: "Montre intelligente avec écran AMOLED, GPS intégré, suivi santé avancé et autonomie de 7 jours.",
    rating: 4.6,
    reviews: 1890,
  },
  {
    id: 3,
    name: "Sac à Dos Urbain Premium",
    price: 89.99,
    originalPrice: 129.99,
    image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400&h=400&fit=crop",
    category: "Accessoires",
    description: "Sac à dos élégant en cuir vegan, compartiment laptop 15\", poches anti-vol et design résistant à l'eau.",
    rating: 4.7,
    reviews: 856,
    badge: "Promo",
  },
  {
    id: 4,
    name: "Enceinte Bluetooth Portable",
    price: 79.99,
    image: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=400&h=400&fit=crop",
    category: "Électronique",
    description: "Son puissant à 360°, étanche IPX7, autonomie 20h. Parfaite pour toutes vos aventures.",
    rating: 4.5,
    reviews: 3210,
  },
  {
    id: 5,
    name: "Sneakers Minimalistes",
    price: 119.99,
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&h=400&fit=crop",
    category: "Mode",
    description: "Sneakers au design épuré, semelle en mousse ultra-confort, cuir recyclé. Style et durabilité.",
    rating: 4.9,
    reviews: 1567,
    badge: "Nouveau",
  },
  {
    id: 6,
    name: "Lampe de Bureau LED Design",
    price: 59.99,
    originalPrice: 79.99,
    image: "https://images.unsplash.com/photo-1507473885765-e6ed057ab6fe?w=400&h=400&fit=crop",
    category: "Maison",
    description: "Lampe LED avec 5 niveaux de luminosité, température de couleur ajustable et port USB intégré.",
    rating: 4.4,
    reviews: 723,
  },
  {
    id: 7,
    name: "Tapis de Yoga Premium",
    price: 49.99,
    image: "https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?w=400&h=400&fit=crop",
    category: "Sport",
    description: "Tapis antidérapant en caoutchouc naturel, épaisseur 6mm, marquages d'alignement intégrés.",
    rating: 4.7,
    reviews: 445,
  },
  {
    id: 8,
    name: "Lunettes de Soleil Aviator",
    price: 69.99,
    originalPrice: 99.99,
    image: "https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=400&h=400&fit=crop",
    category: "Accessoires",
    description: "Verres polarisés UV400, monture en titane léger, étui en cuir inclus.",
    rating: 4.6,
    reviews: 1120,
    badge: "Promo",
  },
];
