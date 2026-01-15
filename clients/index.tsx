
import React, { useState, useEffect } from 'react';
import { createRoot } from 'react-dom/client';

// Types & Utils
import { Category, SortOption, ViewState, PaymentPlan, Product, CartItem, Review, User, Order } from './types';
import { getItemPayablePrice } from './utils';
import { INITIAL_PRODUCTS, INITIAL_REVIEWS, INITIAL_SUB_CATEGORIES } from './data';

// Components
import { Header } from './Header';
import { Footer } from './Footer';
import { Hero } from './Hero';
import { FilterSidebar, CategoryPills, SubCategoryPills } from './Filters';
import { AuthForms } from './Auth';
import { AdminDashboard } from './Admin';
import { PlanSelectionModal, QuickViewModal, ReviewsModal } from './Modals';
import { ProductCard } from './ProductCard';
import { CartSidebar } from './CartSidebar';
import { CheckoutView } from './CheckoutView';
import { WishlistView } from './WishlistView';
import { SalesAssistant } from './SalesAssistant';
import { ProfileView } from './ProfileView';

// New Components for Kilimall Roadmap Features
const QuickLinks = () => (
  <div className="container mx-auto px-4 py-6">
    <div className="grid grid-cols-4 md:grid-cols-8 gap-4 text-center">
      {[
        { icon: 'fa-solid fa-medal', label: 'Official Stores', color: 'text-red-500' },
        { icon: 'fa-solid fa-plane', label: 'Global Shipping', color: 'text-blue-500' },
        { icon: 'fa-solid fa-coins', label: 'Coins', color: 'text-yellow-500' },
        { icon: 'fa-solid fa-ticket', label: 'Vouchers', color: 'text-green-500' },
        { icon: 'fa-solid fa-bolt', label: 'Flash Sales', color: 'text-orange-500' },
        { icon: 'fa-solid fa-truck-fast', label: 'Free Delivery', color: 'text-purple-500' },
        { icon: 'fa-solid fa-mobile-screen', label: 'Top-Up', color: 'text-indigo-500' },
        { icon: 'fa-solid fa-gift', label: 'Gifts', color: 'text-pink-500' }
      ].map((item, idx) => (
        <div key={idx} className="flex flex-col items-center gap-2 cursor-pointer group">
          <div className="w-12 h-12 bg-white rounded-full shadow-sm flex items-center justify-center border border-gray-100 group-hover:shadow-md transition-shadow">
            <i className={`${item.icon} text-2xl ${item.color}`}></i>
          </div>
          <span className="text-xs font-medium text-gray-700">{item.label}</span>
        </div>
      ))}
    </div>
  </div>
);

const FlashSaleSection = ({ products, onAdd, onQuickView, isWishlisted, onToggleWishlist, onShowReviews }: any) => {
    const [timeLeft, setTimeLeft] = useState({ hours: 5, minutes: 45, seconds: 12 });

    useEffect(() => {
        const timer = setInterval(() => {
            setTimeLeft(prev => {
                if (prev.seconds > 0) return { ...prev, seconds: prev.seconds - 1 };
                if (prev.minutes > 0) return { ...prev, minutes: prev.minutes - 1, seconds: 59 };
                if (prev.hours > 0) return { ...prev, hours: prev.hours - 1, minutes: 59, seconds: 59 };
                return prev;
            });
        }, 1000);
        return () => clearInterval(timer);
    }, []);

    const flashProducts = products.filter((p: Product) => p.isFlashSale);

    if (flashProducts.length === 0) return null;

    return (
        <div className="container mx-auto px-4 mb-8">
            <div className="bg-gradient-to-r from-red-600 to-orange-600 rounded-t-xl p-4 flex justify-between items-center text-white">
                <div className="flex items-center gap-4">
                    <h2 className="text-xl md:text-2xl font-bold italic flex items-center gap-2">
                        <i className="fa-solid fa-bolt text-yellow-300"></i> FLASH SALE
                    </h2>
                    <div className="hidden md:flex items-center gap-2 bg-white/20 px-3 py-1 rounded text-sm font-bold">
                        <span>Ends in:</span>
                        <div className="flex gap-1">
                            <span className="bg-black text-white px-1.5 rounded">{String(timeLeft.hours).padStart(2, '0')}</span> :
                            <span className="bg-black text-white px-1.5 rounded">{String(timeLeft.minutes).padStart(2, '0')}</span> :
                            <span className="bg-black text-white px-1.5 rounded">{String(timeLeft.seconds).padStart(2, '0')}</span>
                        </div>
                    </div>
                </div>
                <button className="text-sm font-bold hover:underline">See All <i className="fa-solid fa-chevron-right text-xs"></i></button>
            </div>
            <div className="bg-orange-50 p-4 rounded-b-xl border border-orange-100">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                    {flashProducts.map((product: Product) => (
                        <ProductCard
                            key={product.id}
                            product={product}
                            onAdd={onAdd}
                            onShowReviews={onShowReviews}
                            isWishlisted={isWishlisted(product.id)}
                            onToggleWishlist={onToggleWishlist}
                            onQuickView={onQuickView}
                        />
                    ))}
                </div>
            </div>
        </div>
    );
}

const SearchView = ({ products, onAdd, onShowReviews, isWishlisted, onToggleWishlist, onQuickView }: any) => {
  const [query, setQuery] = useState('');
  
  const results = query 
    ? products.filter((p: Product) => p.title.toLowerCase().includes(query.toLowerCase()))
    : [];

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-8">Search Products</h1>
        
        <div className="relative mb-10 max-w-xl mx-auto">
          <input
            type="text"
            className="w-full border border-gray-300 rounded-lg pl-12 pr-4 py-3 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent"
            placeholder="Search for headphones, shoes, etc..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            autoFocus
          />
          <i className="fa-solid fa-magnifying-glass absolute left-4 top-3.5 text-gray-400 text-lg"></i>
        </div>

        {query && (
            <div className="mb-6">
                <h2 className="text-xl font-medium text-gray-700">
                    {results.length > 0 
                        ? `Found ${results.length} results for "${query}"`
                        : `No results found for "${query}"`
                    }
                </h2>
            </div>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {results.map((product: Product) => (
             <ProductCard 
                key={product.id} 
                product={product} 
                onAdd={onAdd}
                onShowReviews={onShowReviews}
                isWishlisted={isWishlisted(product.id)}
                onToggleWishlist={onToggleWishlist}
                onQuickView={onQuickView}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

const App = () => {
  const [view, setView] = useState<ViewState>('home');
  // Initialize categories state with default values
  const [categories, setCategories] = useState<Category[]>([
      'All', 'Phones', 'Carpets', 'Electronics', 'Shoes', 'Fashion', 'Furniture', 'Beauty', 'Sports', 'Automotive'
  ]);
  const [subCategoryMap, setSubCategoryMap] = useState<Record<string, string[]>>(INITIAL_SUB_CATEGORIES);
  
  const [selectedCategories, setSelectedCategories] = useState<Category[]>(['All']);
  const [selectedSubCategories, setSelectedSubCategories] = useState<string[]>([]);
  
  const [searchTerm, setSearchTerm] = useState('');
  const [sortBy, setSortBy] = useState<SortOption>('featured');
  const [products, setProducts] = useState<Product[]>(INITIAL_PRODUCTS);
  const [reviews, setReviews] = useState<Review[]>(INITIAL_REVIEWS);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [wishlist, setWishlist] = useState<number[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [user, setUser] = useState<User | null>(null);

  // Users State (Simulated Database)
  const [users, setUsers] = useState<User[]>([
      { name: 'Sam Admin', email: 'sam@gmail.com', role: 'admin' },
      { name: 'John Doe', email: 'john@example.com', role: 'customer' }
  ]);

  // Orders State (Simulated Database)
  const [orders, setOrders] = useState<Order[]>([
    {
        id: 'ORD-7782-XJ',
        customerId: 'john@example.com',
        customerName: 'John Doe',
        date: '2023-11-20',
        total: 18500,
        status: 'Delivered',
        items: [
            { id: 1, title: 'Samsung Galaxy A14 64GB', image: 'https://images.unsplash.com/photo-1610945265078-d86f3d292999?auto=format&fit=crop&q=80&w=500', price: 18500, quantity: 1 }
        ],
        location: { lat: -1.2921, lng: 36.8219, address: 'Nairobi CBD', city: 'Nairobi' }
    }
  ]);

  // Filter States
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 150000]);
  const [minRating, setMinRating] = useState<number | null>(null);
  
  // Modals state
  const [selectedProductForReviews, setSelectedProductForReviews] = useState<Product | null>(null);
  const [selectedProductForQuickView, setSelectedProductForQuickView] = useState<Product | null>(null);
  const [selectedProductForPlan, setSelectedProductForPlan] = useState<Product | null>(null);

  // Success Modal
  const [showOrderSuccess, setShowOrderSuccess] = useState(false);

  // Derived state
  const filteredProducts = products
    .filter(p => {
        const matchesCategory = selectedCategories.includes('All') || selectedCategories.includes(p.category);
        const matchesSubCategory = selectedSubCategories.length === 0 || (p.subCategory && selectedSubCategories.includes(p.subCategory));
        const matchesPrice = p.price >= priceRange[0] && p.price <= priceRange[1];
        const matchesRating = minRating === null || p.rating >= minRating;

        return matchesCategory && matchesSubCategory && matchesPrice && matchesRating;
    })
    .sort((a, b) => {
        switch (sortBy) {
            case 'price-asc': return a.price - b.price;
            case 'price-desc': return b.price - a.price;
            case 'rating': return b.rating - a.rating;
            case 'name': return a.title.localeCompare(b.title);
            default: return 0;
        }
    });

  const cartTotal = cart.reduce((sum, item) => sum + (getItemPayablePrice(item) * item.quantity), 0);
  const wishlistItems = products.filter(p => wishlist.includes(p.id));

  // Identify visible sub-categories based on selected category
  const activeSubCategories = (selectedCategories.length === 1 && selectedCategories[0] !== 'All') 
      ? subCategoryMap[selectedCategories[0]] || [] 
      : [];

  // --- Handlers ---

  const handleCategoryChange = (cat: Category) => {
    if (cat === 'All') {
        setSelectedCategories(['All']);
        setSelectedSubCategories([]); 
    } else {
        const newCats = selectedCategories.includes('All') ? [] : [...selectedCategories];
        if (newCats.includes(cat)) {
            const filtered = newCats.filter(c => c !== cat);
            setSelectedCategories(filtered.length ? filtered : ['All']);
        } else {
            setSelectedCategories([...newCats, cat]);
        }
    }
  };
  
  const handleSubCategoryChange = (subCat: string) => {
      if (selectedSubCategories.includes(subCat)) {
          setSelectedSubCategories(selectedSubCategories.filter(s => s !== subCat));
      } else {
          setSelectedSubCategories([...selectedSubCategories, subCat]);
      }
  };

  const handlePillClick = (cat: Category) => {
    if (selectedCategories.length === 1 && selectedCategories[0] === cat && cat !== 'All') {
        setSelectedCategories(['All']);
        setSelectedSubCategories([]);
    } else {
        setSelectedCategories([cat]);
        setSelectedSubCategories([]);
    }
  };

  const handleAddToCartClick = (product: Product) => {
    if (product.installment) {
        setSelectedProductForPlan(product);
    } else {
        addToCart(product, 'full');
    }
  };

  const addToCart = (product: Product, plan: PaymentPlan) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === product.id && item.plan === plan);
      if (existing) {
        return prev.map(item => 
          (item.id === product.id && item.plan === plan) ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prev, { ...product, quantity: 1, plan }];
    });
    setIsCartOpen(true);
    setSelectedProductForPlan(null); 
  };

  const removeFromCart = (id: number, plan: PaymentPlan) => {
    setCart(prev => prev.filter(item => !(item.id === id && item.plan === plan)));
  };

  const toggleWishlist = (id: number) => {
    setWishlist(prev => 
      prev.includes(id) ? prev.filter(pid => pid !== id) : [...prev, id]
    );
  };

  const addReview = (productId: number, rating: number, comment: string, userName: string) => {
    const newReview: Review = {
        id: Date.now().toString(),
        productId,
        rating,
        comment,
        userName,
        date: new Date().toISOString().split('T')[0]
    };
    setReviews([newReview, ...reviews]);
    
    setProducts(prev => prev.map(p => {
        if (p.id === productId) {
            const productReviews = reviews.filter(r => r.productId === productId);
            const totalRating = productReviews.reduce((sum, r) => sum + r.rating, 0) + rating;
            const newCount = productReviews.length + 1;
            return { ...p, rating: totalRating / newCount, reviews: newCount };
        }
        return p;
    }));
  };

  const handleCheckout = () => {
      // Must be logged in to checkout
      if (!user) {
          setView('login');
      } else {
          setIsCartOpen(false);
          setView('checkout');
      }
  };

  const handlePlaceOrder = (details: any) => {
      // Create new order object
      const newOrder: Order = {
          id: `ORD-${Math.floor(Math.random() * 10000)}-${Date.now().toString().slice(-2)}`,
          customerId: user ? user.email : 'guest',
          customerName: details.name || (user ? user.name : 'Guest'),
          date: new Date().toISOString().split('T')[0],
          total: cartTotal + 200, // + delivery fee
          status: 'Pending',
          items: cart.map(item => ({
              id: item.id,
              title: item.title,
              image: item.image,
              price: getItemPayablePrice(item),
              quantity: item.quantity
          })),
          location: details.lat ? {
              lat: details.lat,
              lng: details.lng,
              address: details.address,
              city: details.city || 'Unknown'
          } : undefined
      };

      setOrders([newOrder, ...orders]);
      setCart([]);
      setShowOrderSuccess(true);
      setView('home');
  };

  const handleLoginSuccess = (loggedInUser: User) => {
      // Check if user already exists in mock DB, if not add them
      if (!users.find(u => u.email === loggedInUser.email)) {
          setUsers([...users, loggedInUser]);
      } else {
          // If they exist, update their info if needed (skipping for simple demo)
      }
      
      setUser(loggedInUser);
      if (loggedInUser.role === 'admin') {
          setView('admin-dashboard');
      } else {
          setView('home');
      }
  };

  const handleLogout = () => {
      setUser(null);
      setView('home');
  };

  const handleDeleteUserAccount = () => {
      if (user) {
          setUsers(users.filter(u => u.email !== user.email));
          setUser(null);
          setView('home');
      }
  };

  // --- Admin Handlers ---
  const handleAddProduct = (newProduct: Product) => {
      const maxId = Math.max(...products.map(p => p.id), 0);
      setProducts([{ ...newProduct, id: maxId + 1 }, ...products]);
  };

  const handleUpdateProduct = (updatedProduct: Product) => {
      setProducts(products.map(p => p.id === updatedProduct.id ? updatedProduct : p));
  };

  const handleDeleteProduct = (id: number) => {
      setProducts(products.filter(p => p.id !== id));
      setCart(cart.filter(item => item.id !== id));
      setWishlist(wishlist.filter(wid => wid !== id));
  };

  const handleAddCategory = (category: string) => {
      if (!categories.includes(category)) {
          setCategories([...categories, category]);
          setSubCategoryMap(prev => ({ ...prev, [category]: [] }));
      }
  };

  const handleEditCategory = (oldName: Category, newName: Category) => {
      if (categories.includes(newName)) {
          alert('Category name already exists!');
          return;
      }
      setCategories(categories.map(c => c === oldName ? newName : c));
      const newMap = { ...subCategoryMap };
      if (newMap[oldName]) {
          newMap[newName] = newMap[oldName];
          delete newMap[oldName];
          setSubCategoryMap(newMap);
      }
      setProducts(products.map(p => p.category === oldName ? { ...p, category: newName } : p));
      if (selectedCategories.includes(oldName)) {
          setSelectedCategories(selectedCategories.map(c => c === oldName ? newName : c));
      }
  };

  const handleDeleteCategory = (category: string) => {
      if (category === 'All') return; 
      setCategories(categories.filter(c => c !== category));
      const newMap = { ...subCategoryMap };
      delete newMap[category];
      setSubCategoryMap(newMap);
  };
  
  const handleAddSubCategory = (category: string, subCategory: string) => {
      if (subCategoryMap[category] && !subCategoryMap[category].includes(subCategory)) {
          setSubCategoryMap(prev => ({
              ...prev,
              [category]: [...prev[category], subCategory]
          }));
      }
  };

  const handleDeleteSubCategory = (category: string, subCategory: string) => {
      if (subCategoryMap[category]) {
          setSubCategoryMap(prev => ({
              ...prev,
              [category]: prev[category].filter(s => s !== subCategory)
          }));
          setProducts(prev => prev.map(p => 
             (p.category === category && p.subCategory === subCategory) ? { ...p, subCategory: undefined } : p
          ));
      }
  };

  const handleAddAdmin = (email: string, name: string) => {
      if (users.find(u => u.email === email)) {
          alert('User with this email already exists.');
          return;
      }
      const newAdmin: User = { name, email, role: 'admin' };
      setUsers([...users, newAdmin]);
  };

  if (view === 'login' || view === 'signup' || view === 'admin-login') {
      return <AuthForms view={view} onChangeView={setView} onLoginSuccess={handleLoginSuccess} />;
  }

  if (view === 'admin-dashboard') {
      return <AdminDashboard 
          products={products}
          categories={categories}
          subCategories={subCategoryMap}
          orders={orders}
          users={users}
          onLogout={handleLogout}
          onAddProduct={handleAddProduct}
          onUpdateProduct={handleUpdateProduct}
          onDeleteProduct={handleDeleteProduct}
          onAddCategory={handleAddCategory}
          onDeleteCategory={handleDeleteCategory}
          onEditCategory={handleEditCategory}
          onAddSubCategory={handleAddSubCategory}
          onDeleteSubCategory={handleDeleteSubCategory}
          onAddAdmin={handleAddAdmin}
      />;
  }

  return (
    <div className="min-h-screen flex flex-col font-sans text-gray-900">
      <Header 
        cartCount={cart.reduce((a, b) => a + b.quantity, 0)}
        wishlistCount={wishlist.length}
        onOpenCart={() => setIsCartOpen(true)}
        onOpenWishlist={() => setView('wishlist')}
        onGoHome={() => setView('home')}
        onSearch={(term) => setSearchTerm(term)}
        searchTerm={searchTerm}
        user={user}
        onSignIn={() => setView('login')}
        onLogout={handleLogout}
        onAdminDashboard={() => setView('admin-dashboard')}
        onProfile={() => setView('profile')}
        view={view}
        onGoToSearch={() => setView('search')}
      />

      {view === 'home' && (
        <>
          <Hero />
          <QuickLinks />
          <CategoryPills 
            categories={categories}
            selected={selectedCategories} 
            onSelect={handlePillClick} 
          />
          
          {/* Sub Categories Display */}
          {activeSubCategories.length > 0 && (
             <SubCategoryPills 
                subCategories={activeSubCategories}
                selected={selectedSubCategories}
                onSelect={handleSubCategoryChange}
             />
          )}

          <main className="container mx-auto px-4 py-8 flex-1">
            
            <FlashSaleSection 
                products={products} 
                onAdd={handleAddToCartClick}
                onQuickView={setSelectedProductForQuickView}
                isWishlisted={(id: number) => wishlist.includes(id)}
                onToggleWishlist={toggleWishlist}
                onShowReviews={setSelectedProductForReviews}
            />

            <div className="flex flex-col lg:flex-row gap-8">
                <div className="hidden lg:block w-64 flex-shrink-0">
                    <FilterSidebar 
                        categories={categories}
                        subCategories={subCategoryMap}
                        selectedCategories={selectedCategories}
                        selectedSubCategories={selectedSubCategories}
                        onCategoryChange={handleCategoryChange}
                        onSubCategoryChange={handleSubCategoryChange}
                        priceRange={priceRange}
                        onPriceRangeChange={setPriceRange}
                        minRating={minRating}
                        onMinRatingChange={setMinRating}
                        isOpen={true} 
                        onClose={() => {}}
                    />
                </div>

                <div className="flex-1">
                    <div className="flex justify-between items-center mb-6">
                        <div className="flex items-center gap-2">
                             <h2 className="text-2xl font-bold text-gray-800">
                                {selectedCategories.includes('All') ? 'All Products' : selectedCategories.join(', ')}
                             </h2>
                             <span className="text-sm text-gray-500">({filteredProducts.length} items)</span>
                        </div>
                        
                        <div className="flex gap-2">
                            <button 
                                onClick={() => setIsFilterOpen(true)}
                                className="lg:hidden bg-white border border-gray-300 text-gray-700 px-4 py-2 rounded-lg flex items-center gap-2 font-medium"
                            >
                                <i className="fa-solid fa-filter"></i> Filter
                            </button>
                            
                            <div className="relative">
                                <select 
                                    value={sortBy}
                                    onChange={(e) => setSortBy(e.target.value as SortOption)}
                                    className="appearance-none bg-white border border-gray-300 text-gray-700 py-2 pl-4 pr-8 rounded-lg focus:outline-none focus:border-orange-500 cursor-pointer"
                                >
                                    <option value="featured">Featured</option>
                                    <option value="price-asc">Price: Low to High</option>
                                    <option value="price-desc">Price: High to Low</option>
                                    <option value="rating">Top Rated</option>
                                    <option value="name">Name: A-Z</option>
                                </select>
                                <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-gray-700">
                                    <i className="fa-solid fa-chevron-down text-xs"></i>
                                </div>
                            </div>
                        </div>
                    </div>

                    {filteredProducts.length === 0 ? (
                        <div className="text-center py-20 bg-white rounded-xl border border-dashed border-gray-300">
                            <i className="fa-solid fa-magnifying-glass text-4xl text-gray-300 mb-4"></i>
                            <h3 className="text-xl font-medium text-gray-800">No products found</h3>
                            <p className="text-gray-500">Try adjusting your filters.</p>
                            <button 
                                onClick={() => {
                                    setPriceRange([0, 150000]);
                                    setSelectedCategories(['All']);
                                    setSelectedSubCategories([]);
                                    setMinRating(null);
                                }}
                                className="mt-4 text-orange-500 font-bold hover:underline"
                            >
                                Clear all filters
                            </button>
                        </div>
                    ) : (
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                        {filteredProducts.map(product => (
                            <ProductCard 
                            key={product.id} 
                            product={product} 
                            onAdd={handleAddToCartClick}
                            onShowReviews={setSelectedProductForReviews}
                            isWishlisted={wishlist.includes(product.id)}
                            onToggleWishlist={toggleWishlist}
                            onQuickView={setSelectedProductForQuickView}
                            />
                        ))}
                        </div>
                    )}
                </div>
            </div>
          </main>
        </>
      )}

      {view === 'search' && (
        <SearchView 
            products={products}
            onAdd={handleAddToCartClick}
            onShowReviews={setSelectedProductForReviews}
            isWishlisted={(id: number) => wishlist.includes(id)}
            onToggleWishlist={toggleWishlist}
            onQuickView={setSelectedProductForQuickView}
        />
      )}

      {view === 'wishlist' && (
        <WishlistView 
          wishlistItems={wishlistItems}
          onRemove={toggleWishlist}
          onAddToCart={handleAddToCartClick}
          onGoHome={() => setView('home')}
        />
      )}

      {view === 'checkout' && (
        <CheckoutView 
            cartItems={cart}
            total={cartTotal}
            onPlaceOrder={handlePlaceOrder}
            onBack={() => setView('home')}
        />
      )}

      {view === 'profile' && user && (
          <ProfileView 
              user={user} 
              orders={orders}
              onLogout={handleLogout} 
              onDeleteAccount={handleDeleteUserAccount}
              onGoHome={() => setView('home')}
          />
      )}

      <Footer />

      <FilterSidebar 
          categories={categories}
          subCategories={subCategoryMap}
          selectedCategories={selectedCategories}
          selectedSubCategories={selectedSubCategories}
          onCategoryChange={handleCategoryChange}
          onSubCategoryChange={handleSubCategoryChange}
          priceRange={priceRange}
          onPriceRangeChange={setPriceRange}
          minRating={minRating}
          onMinRatingChange={setMinRating}
          isOpen={isFilterOpen}
          onClose={() => setIsFilterOpen(false)}
      />

      <CartSidebar 
        isOpen={isCartOpen} 
        onClose={() => setIsCartOpen(false)} 
        cartItems={cart} 
        onRemove={removeFromCart}
        total={cartTotal}
        onCheckout={handleCheckout}
      />

      <ReviewsModal 
        isOpen={!!selectedProductForReviews}
        onClose={() => setSelectedProductForReviews(null)}
        product={selectedProductForReviews}
        reviews={selectedProductForReviews ? reviews.filter(r => r.productId === selectedProductForReviews.id) : []}
        onAddReview={addReview}
      />

      <QuickViewModal
        isOpen={!!selectedProductForQuickView}
        onClose={() => setSelectedProductForQuickView(null)}
        product={selectedProductForQuickView}
        onAdd={addToCart}
      />

      <PlanSelectionModal
        isOpen={!!selectedProductForPlan}
        onClose={() => setSelectedProductForPlan(null)}
        product={selectedProductForPlan}
        onConfirm={(plan) => selectedProductForPlan && addToCart(selectedProductForPlan, plan)}
      />

      {showOrderSuccess && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
              <div className="absolute inset-0 bg-black/60 backdrop-blur-sm"></div>
              <div className="bg-white rounded-2xl p-8 max-w-sm w-full relative z-10 text-center animate-bounceIn">
                  <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                      <i className="fa-solid fa-check text-4xl text-green-500"></i>
                  </div>
                  <h2 className="text-2xl font-bold text-gray-800 mb-2">Order Placed!</h2>
                  <p className="text-gray-500 mb-6">Your order has been placed successfully. We will contact you shortly for delivery.</p>
                  <button 
                    onClick={() => setShowOrderSuccess(false)}
                    className="bg-orange-500 text-white px-8 py-3 rounded-full font-bold hover:bg-orange-600 transition-colors w-full"
                  >
                      Continue Shopping
                  </button>
              </div>
          </div>
      )}

      <SalesAssistant products={products} />
    </div>
  );
};

const container = document.getElementById('root');
const root = createRoot(container!);
root.render(<App />);
