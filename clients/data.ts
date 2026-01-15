
import { Product, Review } from './types';

export const INITIAL_SUB_CATEGORIES: Record<string, string[]> = {
    'Phones': ['Smartphones', 'Feature Phones', 'Refurbished', 'Accessories'],
    'Carpets': ['Modern', 'Traditional', 'Shaggy', 'Mats'],
    'Electronics': ['TVs', 'Audio', 'Home Appliances', 'Laptops'],
    'Shoes': ['Sneakers', 'Formal', 'Sandals', 'Boots'],
    'Fashion': ['Men', 'Women', 'Kids', 'Accessories'],
    'Furniture': ['Living Room', 'Bedroom', 'Office', 'Outdoor'],
    'Beauty': ['Fragrance', 'Makeup', 'Skincare', 'Haircare'],
    'Sports': ['Equipment', 'Apparel', 'Footwear', 'Nutrition'],
    'Automotive': ['Car Care', 'Electronics', 'Tools', 'Accessories']
};

export const INITIAL_PRODUCTS: Product[] = [
  // Phones
  {
    id: 1,
    title: "Samsung Galaxy A14 64GB",
    category: "Phones",
    subCategory: "Smartphones",
    price: 18500,
    image: "https://images.unsplash.com/photo-1610945265078-d86f3d292999?auto=format&fit=crop&q=80&w=500",
    rating: 4.5,
    reviews: 120,
    installment: { deposit: 4500, daily: 70, durationDays: 365 },
    discount: 10,
    description: "Experience the power of 5G with the Samsung Galaxy A14. Featuring a 6.6-inch PLS LCD display, 50MP triple camera system, and a long-lasting 5000mAh battery.",
    isFlashSale: true,
    soldCount: 450,
    totalStock: 500
  },
  {
    id: 2,
    title: "Infinix Hot 30 Play",
    category: "Phones",
    subCategory: "Smartphones",
    price: 16000,
    image: "https://images.unsplash.com/photo-1598327773204-7c331525164d?auto=format&fit=crop&q=80&w=500",
    rating: 4.2,
    reviews: 85,
    installment: { deposit: 3000, daily: 60, durationDays: 365 },
    description: "The Infinix Hot 30 Play is designed for entertainment with its massive 6000mAh battery and 90Hz refresh rate display."
  },
  {
    id: 3,
    title: "Tecno Spark 10C",
    category: "Phones",
    subCategory: "Smartphones",
    price: 15500,
    image: "https://images.unsplash.com/photo-1567581935884-3349723552ca?auto=format&fit=crop&q=80&w=500",
    rating: 4.0,
    reviews: 200,
    installment: { deposit: 3500, daily: 50, durationDays: 365 },
    discount: 5,
    description: "Capture your best moments with the Tecno Spark 10C. It offers a 16MP clear selfie camera, 128GB of storage, and smooth performance."
  },
  {
    id: 4,
    title: "iPhone 14 Pro Refurbished",
    category: "Phones",
    subCategory: "Refurbished",
    price: 95000,
    image: "https://images.unsplash.com/photo-1696446701796-da61225697cc?auto=format&fit=crop&q=80&w=500",
    rating: 4.8,
    reviews: 45,
    description: "A pristine condition refurbished iPhone 14 Pro. Features the Dynamic Island, A16 Bionic chip, and a pro-level camera system.",
    isFlashSale: true,
    soldCount: 12,
    totalStock: 20
  },
  
  // Carpets
  {
    id: 5,
    title: "Modern 3D Geometric Carpet",
    category: "Carpets",
    subCategory: "Modern",
    price: 3500,
    image: "https://images.unsplash.com/photo-1575414723300-08248220556d?auto=format&fit=crop&q=80&w=500",
    rating: 4.6,
    reviews: 30,
    discount: 15,
    description: "Add a touch of modern elegance to your living room with this 3D geometric pattern carpet. Soft, durable, and easy to clean.",
    isFlashSale: true,
    soldCount: 89,
    totalStock: 100
  },
  {
    id: 6,
    title: "Fluffy Shaggy Grey Rug",
    category: "Carpets",
    subCategory: "Shaggy",
    price: 2800,
    image: "https://images.unsplash.com/photo-1534882144832-680c42730242?auto=format&fit=crop&q=80&w=500",
    rating: 4.7,
    reviews: 150,
    description: "Sink your toes into this luxurious fluffy shaggy rug. Perfect for bedrooms and cozy corners."
  },
  {
    id: 7,
    title: "Traditional Persian Style Rug",
    category: "Carpets",
    subCategory: "Traditional",
    price: 8500,
    image: "https://images.unsplash.com/photo-1596172605807-63529b6f9593?auto=format&fit=crop&q=80&w=500",
    rating: 4.9,
    reviews: 12,
    description: "A timeless traditional Persian style rug that brings warmth and sophistication to any room. High-quality weave."
  },

  // Electronics
  {
    id: 8,
    title: "Sony Soundbar 5.1ch",
    category: "Electronics",
    subCategory: "Audio",
    price: 25000,
    image: "https://images.unsplash.com/photo-1517409278235-515a0c32454b?auto=format&fit=crop&q=80&w=500",
    rating: 4.4,
    reviews: 67,
    description: "Immerse yourself in cinema-quality sound with this Sony 5.1ch soundbar system. Wireless subwoofer included."
  },
  {
    id: 9,
    title: "43 Inch Smart Android TV",
    category: "Electronics",
    subCategory: "TVs",
    price: 22000,
    image: "https://images.unsplash.com/photo-1593784991067-945929342734?auto=format&fit=crop&q=80&w=500",
    rating: 4.1,
    reviews: 210,
    discount: 20,
    description: "Stream your favorite shows in stunning clarity on this 43-inch Android Smart TV. Built-in Chromecast and Google Assistant.",
    isFlashSale: true,
    soldCount: 150,
    totalStock: 200
  },
  {
    id: 10,
    title: "Heavy Duty Blender",
    category: "Electronics",
    subCategory: "Home Appliances",
    price: 4500,
    image: "https://images.unsplash.com/photo-1570222094114-28a9d8890b7e?auto=format&fit=crop&q=80&w=500",
    rating: 4.3,
    reviews: 89,
    description: "Crush ice and blend tough ingredients with ease using this heavy-duty commercial grade blender. Essential for any kitchen."
  },

  // Shoes
  {
    id: 11,
    title: "Nike Air Max 90",
    category: "Shoes",
    subCategory: "Sneakers",
    price: 4500,
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&q=80&w=500",
    rating: 4.8,
    reviews: 150,
    discount: 10,
    description: "Iconic comfort and style. The Nike Air Max 90 stays true to its roots with the iconic Waffle outsole, stitched overlays and classic TPU accents.",
    isFlashSale: true,
    soldCount: 30,
    totalStock: 50
  },
  {
    id: 12,
    title: "Official Leather Oxfords",
    category: "Shoes",
    subCategory: "Formal",
    price: 3200,
    image: "https://images.unsplash.com/photo-1614252235316-8c857d38b5f4?auto=format&fit=crop&q=80&w=500",
    rating: 4.5,
    reviews: 45,
    description: "Premium leather oxford shoes perfect for office wear and formal occasions. Comfortable sole for all-day wear."
  },
  {
    id: 13,
    title: "Classic Canvas Sneakers",
    category: "Shoes",
    subCategory: "Sneakers",
    price: 1500,
    image: "https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?auto=format&fit=crop&q=80&w=500",
    rating: 4.2,
    reviews: 89,
    description: "Casual canvas sneakers for everyday use. Lightweight and breathable."
  },
  
  // Fashion
  {
    id: 14,
    title: "Men's Slim Fit Suit",
    category: "Fashion",
    subCategory: "Men",
    price: 8500,
    image: "https://images.unsplash.com/photo-1594938298603-c8148c47e356?auto=format&fit=crop&q=80&w=500",
    rating: 4.7,
    reviews: 25,
    description: "Sharp and stylish slim-fit suit for men. Perfect for weddings, business meetings, and formal events."
  },
  {
    id: 15,
    title: "Luxury Leather Handbag",
    category: "Fashion",
    subCategory: "Accessories",
    price: 4200,
    image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&q=80&w=500",
    rating: 4.9,
    reviews: 60,
    isFlashSale: true,
    soldCount: 45,
    totalStock: 60,
    description: "Elegant high-quality leather handbag. Spacious and durable, a perfect accessory for any outfit."
  },

  // Furniture
  {
    id: 16,
    title: "Modern L-Shaped Sofa",
    category: "Furniture",
    subCategory: "Living Room",
    price: 45000,
    image: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&q=80&w=500",
    rating: 4.6,
    reviews: 18,
    description: "Comfortable and stylish L-shaped sofa. Fits perfectly in modern living rooms. Premium fabric upholstery."
  },
  {
    id: 17,
    title: "Wooden Coffee Table",
    category: "Furniture",
    subCategory: "Living Room",
    price: 6500,
    image: "https://images.unsplash.com/photo-1532372320572-cda25653a26d?auto=format&fit=crop&q=80&w=500",
    rating: 4.3,
    reviews: 42,
    description: "Minimalist wooden coffee table with storage shelf. Sturdy construction and elegant finish."
  },

  // Beauty
  {
    id: 18,
    title: "Chanel Coco Mademoiselle",
    category: "Beauty",
    subCategory: "Fragrance",
    price: 12500,
    image: "https://images.unsplash.com/photo-1594035910387-fea47794261f?auto=format&fit=crop&q=80&w=500",
    rating: 5.0,
    reviews: 110,
    description: "An iconic fragrance. Fresh, amber, and feminine. Long-lasting scent."
  },
  {
    id: 19,
    title: "Professional Makeup Kit",
    category: "Beauty",
    subCategory: "Makeup",
    price: 3800,
    image: "https://images.unsplash.com/photo-1512496015851-a90fb38ba796?auto=format&fit=crop&q=80&w=500",
    rating: 4.4,
    reviews: 75,
    description: "Complete professional makeup kit with eyeshadows, lipsticks, and brushes. All-in-one solution."
  },

  // Sports
  {
    id: 20,
    title: "Professional Football",
    category: "Sports",
    subCategory: "Equipment",
    price: 2500,
    image: "https://images.unsplash.com/photo-1614632537423-1e6c2e7e0aab?auto=format&fit=crop&q=80&w=500",
    rating: 4.8,
    reviews: 90,
    description: "High-quality match football. Durable material suitable for all weather conditions."
  },
  {
    id: 21,
    title: "Adjustable Dumbbell Set",
    category: "Sports",
    subCategory: "Equipment",
    price: 8000,
    image: "https://images.unsplash.com/photo-1638536532686-d610adfc8e5c?auto=format&fit=crop&q=80&w=500",
    rating: 4.7,
    reviews: 35,
    description: "Space-saving adjustable dumbbell set. Easy weight adjustment for versatile home workouts."
  },
  
  // Automotive
  {
    id: 22,
    title: "Car Vacuum Cleaner",
    category: "Automotive",
    subCategory: "Car Care",
    price: 2200,
    image: "https://images.unsplash.com/photo-1550963295-019d9a76cc5d?auto=format&fit=crop&q=80&w=500",
    rating: 4.2,
    reviews: 55,
    description: "Portable high-power car vacuum cleaner. Cleans wet and dry messes efficiently."
  }
];

export const INITIAL_REVIEWS: Review[] = [
  { id: '1', productId: 1, userName: "John Doe", rating: 5, comment: "Battery life is amazing!", date: "2023-10-15" },
  { id: '2', productId: 1, userName: "Sarah K.", rating: 4, comment: "Great phone for the price, but camera is average.", date: "2023-10-12" },
  { id: '3', productId: 2, userName: "Mike M.", rating: 5, comment: "Lipa mdogo mdogo plan is a lifesaver.", date: "2023-09-28" },
  { id: '4', productId: 5, userName: "Alice W.", rating: 5, comment: "So soft! My kids love playing on it.", date: "2023-11-01" },
  { id: '5', productId: 8, userName: "TechGuy", rating: 4, comment: "Bass is powerful. Bluetooth connection is stable.", date: "2023-10-30" },
  { id: '6', productId: 11, userName: "SneakerHead", rating: 5, comment: "Authentic and super comfortable.", date: "2023-11-05" },
  { id: '7', productId: 15, userName: "Fashionista", rating: 5, comment: "Absolutely love this bag, looks very expensive.", date: "2023-11-12" },
  { id: '8', productId: 18, userName: "Rose", rating: 5, comment: "My favorite perfume, 100% original.", date: "2023-11-20" },
];
