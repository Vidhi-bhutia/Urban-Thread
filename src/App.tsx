import React, { useState, useEffect } from 'react';
import { ShoppingBag, Heart, User, Search, Menu, X, ArrowRight, Instagram, Twitter, Facebook } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from './lib/utils';
import { Page, Product, Category, CartItem } from './types';
import { PRODUCTS } from './constants';

// --- Components ---

const Navbar = ({ 
  currentPage, 
  setPage, 
  cartCount, 
  wishlistCount 
}: { 
  currentPage: Page, 
  setPage: (p: Page) => void, 
  cartCount: number, 
  wishlistCount: number 
}) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks: { label: string, page: Page }[] = [
    { label: 'Home', page: 'home' },
    { label: 'Shop', page: 'shop' },
    { label: 'Collections', page: 'shop' },
  ];

  return (
    <nav className={cn(
      "fixed top-0 left-0 w-full z-50 transition-all duration-300 px-6 py-4 flex items-center justify-between",
      isScrolled ? "bg-white/80 backdrop-blur-md border-b border-neutral-100 py-3" : "bg-transparent"
    )}>
      <div className="flex items-center gap-8">
        <button onClick={() => setIsMobileMenuOpen(true)} className="lg:hidden">
          <Menu size={24} />
        </button>
        <div className="hidden lg:flex items-center gap-6">
          {navLinks.map(link => (
            <button 
              key={link.label}
              onClick={() => setPage(link.page)}
              className={cn(
                "text-sm uppercase tracking-widest hover:text-brand-gray transition-colors",
                currentPage === link.page ? "font-semibold" : "font-normal"
              )}
            >
              {link.label}
            </button>
          ))}
        </div>
      </div>

      <button 
        onClick={() => setPage('home')}
        className="absolute left-1/2 -translate-x-1/2 text-xl font-serif tracking-[0.2em] uppercase font-semibold"
      >
        Urban Thread Co.
      </button>

      <div className="flex items-center gap-5">
        <button className="hidden sm:block hover:text-brand-gray transition-colors">
          <Search size={20} />
        </button>
        <button onClick={() => setPage('account')} className="hover:text-brand-gray transition-colors">
          <User size={20} />
        </button>
        <button onClick={() => setPage('wishlist')} className="relative hover:text-brand-gray transition-colors">
          <Heart size={20} />
          {wishlistCount > 0 && (
            <span className="absolute -top-2 -right-2 bg-black text-white text-[10px] w-4 h-4 flex items-center justify-center rounded-full">
              {wishlistCount}
            </span>
          )}
        </button>
        <button onClick={() => setPage('cart')} className="relative hover:text-brand-gray transition-colors">
          <ShoppingBag size={20} />
          {cartCount > 0 && (
            <span className="absolute -top-2 -right-2 bg-black text-white text-[10px] w-4 h-4 flex items-center justify-center rounded-full">
              {cartCount}
            </span>
          )}
        </button>
      </div>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div 
            initial={{ x: '-100%' }}
            animate={{ x: 0 }}
            exit={{ x: '-100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed inset-0 bg-white z-[60] p-8 flex flex-col"
          >
            <div className="flex justify-between items-center mb-12">
              <span className="font-serif text-lg tracking-widest uppercase">Menu</span>
              <button onClick={() => setIsMobileMenuOpen(false)}><X size={24} /></button>
            </div>
            <div className="flex flex-col gap-6">
              {navLinks.map(link => (
                <button 
                  key={link.label}
                  onClick={() => { setPage(link.page); setIsMobileMenuOpen(false); }}
                  className="text-2xl font-serif text-left"
                >
                  {link.label}
                </button>
              ))}
            </div>
            <div className="mt-auto pt-8 border-t border-neutral-100 flex flex-col gap-4">
              <button onClick={() => { setPage('account'); setIsMobileMenuOpen(false); }} className="flex items-center gap-3 text-sm uppercase tracking-widest">
                <User size={18} /> My Account
              </button>
              <div className="flex gap-4 mt-4">
                <Instagram size={20} />
                <Twitter size={20} />
                <Facebook size={20} />
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Footer = () => (
  <footer className="bg-neutral-50 pt-20 pb-10 px-6 border-t border-neutral-100">
    <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-20">
      <div>
        <h3 className="font-serif text-xl tracking-widest uppercase mb-6">Urban Thread Co.</h3>
        <p className="text-brand-gray text-sm leading-relaxed mb-6">
          Crafting modern essentials for the urban soul. Based in Mumbai, inspired by the world.
        </p>
        <div className="flex gap-4">
          <Instagram size={20} className="hover:text-brand-gray cursor-pointer" />
          <Twitter size={20} className="hover:text-brand-gray cursor-pointer" />
          <Facebook size={20} className="hover:text-brand-gray cursor-pointer" />
        </div>
      </div>
      <div>
        <h4 className="text-xs uppercase tracking-[0.2em] font-semibold mb-6">Shop</h4>
        <ul className="flex flex-col gap-3 text-sm text-brand-gray">
          <li className="hover:text-black cursor-pointer">New Arrivals</li>
          <li className="hover:text-black cursor-pointer">Men</li>
          <li className="hover:text-black cursor-pointer">Women</li>
          <li className="hover:text-black cursor-pointer">Accessories</li>
        </ul>
      </div>
      <div>
        <h4 className="text-xs uppercase tracking-[0.2em] font-semibold mb-6">Support</h4>
        <ul className="flex flex-col gap-3 text-sm text-brand-gray">
          <li className="hover:text-black cursor-pointer">Contact Us</li>
          <li className="hover:text-black cursor-pointer">Shipping & Returns</li>
          <li className="hover:text-black cursor-pointer">Size Guide</li>
          <li className="hover:text-black cursor-pointer">FAQs</li>
        </ul>
      </div>
      <div>
        <h4 className="text-xs uppercase tracking-[0.2em] font-semibold mb-6">Newsletter</h4>
        <p className="text-sm text-brand-gray mb-4">Join our list for exclusive previews and offers.</p>
        <div className="flex border-b border-black pb-2">
          <input 
            type="email" 
            placeholder="Email Address" 
            className="bg-transparent text-sm w-full outline-none"
          />
          <button className="text-xs uppercase tracking-widest font-semibold">Join</button>
        </div>
      </div>
    </div>
    <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4 text-[10px] uppercase tracking-widest text-brand-gray">
      <p>© 2024 Urban Thread Co. All Rights Reserved.</p>
      <div className="flex gap-6">
        <span>Privacy Policy</span>
        <span>Terms of Service</span>
      </div>
    </div>
  </footer>
);

const ProductCard = ({ 
  product, 
  onClick, 
  onWishlist, 
  isWishlisted 
}: { 
  product: Product, 
  onClick: () => void, 
  onWishlist: (e: React.MouseEvent) => void,
  isWishlisted: boolean,
  key?: string | number
}) => {
  return (
    <motion.div 
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="group cursor-pointer"
      onClick={onClick}
    >
      <div className="relative aspect-[3/4] overflow-hidden bg-neutral-100 mb-4">
        <img 
          src={product.images[0]} 
          alt={product.name}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
          referrerPolicy="no-referrer"
        />
        <button 
          onClick={onWishlist}
          className="absolute top-4 right-4 p-2 bg-white/80 backdrop-blur-sm rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        >
          <Heart size={18} fill={isWishlisted ? "black" : "none"} className={isWishlisted ? "text-black" : ""} />
        </button>
        {product.isNew && (
          <span className="absolute top-4 left-4 bg-black text-white text-[10px] uppercase tracking-widest px-2 py-1">
            New
          </span>
        )}
      </div>
      <div className="flex justify-between items-start">
        <div>
          <h3 className="text-sm uppercase tracking-wider font-medium mb-1">{product.name}</h3>
          <p className="text-xs text-brand-gray uppercase tracking-widest">{product.category}</p>
        </div>
        <p className="text-sm font-medium">₹{product.price.toLocaleString()}</p>
      </div>
    </motion.div>
  );
};

// --- Pages ---

const HomePage = ({ setPage, setSelectedProduct }: { setPage: (p: Page) => void, setSelectedProduct: (p: Product) => void }) => {
  const featuredProducts = PRODUCTS.filter(p => p.isFeatured);

  return (
    <div className="pt-0">
      {/* Hero Section */}
      <section className="relative h-screen w-full overflow-hidden">
        <img 
          src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&q=80&w=2000" 
          alt="Hero"
          className="w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-black/20 flex flex-col items-center justify-center text-white text-center px-6">
          <motion.span 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-xs uppercase tracking-[0.4em] mb-4"
          >
            Spring Summer 2024
          </motion.span>
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="text-5xl md:text-7xl lg:text-8xl font-serif mb-8 max-w-4xl"
          >
            Elegance in Every Thread
          </motion.h1>
          <motion.button 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            onClick={() => setPage('shop')}
            className="px-10 py-4 bg-white text-black text-xs uppercase tracking-[0.2em] font-semibold hover:bg-black hover:text-white transition-all duration-300"
          >
            Explore Collection
          </motion.button>
        </div>
      </section>

      {/* Featured Collections */}
      <section className="py-24 px-6 max-w-7xl mx-auto">
        <div className="flex justify-between items-end mb-12">
          <div>
            <span className="text-[10px] uppercase tracking-[0.3em] text-brand-gray mb-2 block">Curated Selection</span>
            <h2 className="text-4xl font-serif">Featured Pieces</h2>
          </div>
          <button 
            onClick={() => setPage('shop')}
            className="flex items-center gap-2 text-xs uppercase tracking-widest font-semibold border-b border-black pb-1"
          >
            View All <ArrowRight size={14} />
          </button>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
          {featuredProducts.map(product => (
            <ProductCard 
              key={product.id} 
              product={product} 
              onClick={() => { setSelectedProduct(product); setPage('product'); }}
              onWishlist={(e) => { e.stopPropagation(); }} // Implement wishlist logic in App
              isWishlisted={false}
            />
          ))}
        </div>
      </section>

      {/* Brand Story */}
      <section className="bg-neutral-50 py-24 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-serif mb-8 italic">"Fashion is the armor to survive the reality of everyday life."</h2>
          <p className="text-brand-gray leading-relaxed mb-10">
            Urban Thread Co. was born in the heart of Mumbai, where the chaos of the city meets the serenity of the sea. 
            We believe in slow fashion, meticulous craftsmanship, and timeless design that transcends seasons.
          </p>
          <button className="text-xs uppercase tracking-widest font-semibold border-b border-black pb-1">Our Story</button>
        </div>
      </section>

      {/* Categories Grid */}
      <section className="grid grid-cols-1 md:grid-cols-2 h-[80vh]">
        <div className="relative group overflow-hidden cursor-pointer" onClick={() => setPage('shop')}>
          <img 
            src="https://images.unsplash.com/photo-1488161628813-04466f872be2?auto=format&fit=crop&q=80&w=1000" 
            alt="Men"
            className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-black/10 group-hover:bg-black/30 transition-colors flex items-center justify-center">
            <h3 className="text-white text-4xl font-serif tracking-widest uppercase">Men</h3>
          </div>
        </div>
        <div className="relative group overflow-hidden cursor-pointer" onClick={() => setPage('shop')}>
          <img 
            src="https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&q=80&w=1000" 
            alt="Women"
            className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-black/10 group-hover:bg-black/30 transition-colors flex items-center justify-center">
            <h3 className="text-white text-4xl font-serif tracking-widest uppercase">Women</h3>
          </div>
        </div>
      </section>
    </div>
  );
};

const ShopPage = ({ 
  setPage, 
  setSelectedProduct,
  wishlist,
  toggleWishlist
}: { 
  setPage: (p: Page) => void, 
  setSelectedProduct: (p: Product) => void,
  wishlist: string[],
  toggleWishlist: (id: string) => void
}) => {
  const [activeCategory, setActiveCategory] = useState<Category>('All');
  const [sortBy, setSortBy] = useState('newest');
  const categories: Category[] = ['All', 'Men', 'Women', 'Accessories', 'New Arrivals'];

  const filteredProducts = PRODUCTS.filter(p => {
    if (activeCategory === 'All') return true;
    if (activeCategory === 'New Arrivals') return p.isNew;
    return p.category === activeCategory;
  });

  return (
    <div className="pt-32 pb-24 px-6 max-w-7xl mx-auto">
      <div className="mb-16">
        <h1 className="text-5xl font-serif mb-8">The Collection</h1>
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-8 border-b border-neutral-100 pb-8">
          <div className="flex flex-wrap gap-6">
            {categories.map(cat => (
              <button 
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={cn(
                  "text-xs uppercase tracking-widest pb-2 transition-all border-b-2",
                  activeCategory === cat ? "border-black font-semibold" : "border-transparent text-brand-gray"
                )}
              >
                {cat}
              </button>
            ))}
          </div>
          <div className="flex items-center gap-4 text-xs uppercase tracking-widest">
            <span className="text-brand-gray">Sort By:</span>
            <select 
              value={sortBy} 
              onChange={(e) => setSortBy(e.target.value)}
              className="bg-transparent outline-none font-semibold cursor-pointer"
            >
              <option value="newest">Newest</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
            </select>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-16">
        <AnimatePresence mode="popLayout">
          {filteredProducts.map(product => (
            <ProductCard 
              key={product.id} 
              product={product} 
              onClick={() => { setSelectedProduct(product); setPage('product'); }}
              onWishlist={(e) => { e.stopPropagation(); toggleWishlist(product.id); }}
              isWishlisted={wishlist.includes(product.id)}
            />
          ))}
        </AnimatePresence>
      </div>
      
      {filteredProducts.length === 0 && (
        <div className="py-20 text-center">
          <p className="text-brand-gray font-serif text-xl">No products found in this category.</p>
        </div>
      )}
    </div>
  );
};

const ProductDetailPage = ({ 
  product, 
  addToCart,
  toggleWishlist,
  isWishlisted
}: { 
  product: Product, 
  addToCart: (item: CartItem) => void,
  toggleWishlist: (id: string) => void,
  isWishlisted: boolean
}) => {
  const [selectedSize, setSelectedSize] = useState(product.sizes[0]);
  const [selectedColor, setSelectedColor] = useState(product.colors[0]);
  const [mainImage, setMainImage] = useState(product.images[0]);
  const [quantity, setQuantity] = useState(1);
  const [isAdding, setIsAdding] = useState(false);

  const handleAddToCart = () => {
    setIsAdding(true);
    addToCart({
      ...product,
      selectedSize,
      selectedColor,
      quantity
    });
    setTimeout(() => setIsAdding(false), 1000);
  };

  return (
    <div className="pt-32 pb-24 px-6 max-w-7xl mx-auto">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
        {/* Images */}
        <div className="flex flex-col-reverse md:flex-row gap-4">
          <div className="flex md:flex-col gap-4 overflow-x-auto no-scrollbar">
            {product.images.map((img, idx) => (
              <button 
                key={idx} 
                onClick={() => setMainImage(img)}
                className={cn(
                  "w-20 aspect-[3/4] flex-shrink-0 overflow-hidden bg-neutral-100 border-2",
                  mainImage === img ? "border-black" : "border-transparent"
                )}
              >
                <img src={img} alt="" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
              </button>
            ))}
          </div>
          <div className="flex-1 aspect-[3/4] bg-neutral-100 overflow-hidden">
            <motion.img 
              key={mainImage}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              src={mainImage} 
              alt={product.name} 
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </div>
        </div>

        {/* Details */}
        <div className="flex flex-col">
          <div className="mb-8">
            <div className="flex justify-between items-start mb-4">
              <div>
                <span className="text-xs uppercase tracking-[0.3em] text-brand-gray mb-2 block">{product.category}</span>
                <h1 className="text-4xl font-serif mb-2">{product.name}</h1>
              </div>
              <button onClick={() => toggleWishlist(product.id)} className="p-2 hover:bg-neutral-50 rounded-full transition-colors">
                <Heart size={24} fill={isWishlisted ? "black" : "none"} className={isWishlisted ? "text-black" : ""} />
              </button>
            </div>
            <p className="text-2xl font-light">₹{product.price.toLocaleString()}</p>
          </div>

          <p className="text-brand-gray leading-relaxed mb-10">{product.description}</p>

          <div className="space-y-8 mb-12">
            {/* Colors */}
            <div>
              <h4 className="text-xs uppercase tracking-widest font-semibold mb-4">Color: {selectedColor}</h4>
              <div className="flex gap-3">
                {product.colors.map(color => (
                  <button 
                    key={color}
                    onClick={() => setSelectedColor(color)}
                    className={cn(
                      "px-4 py-2 text-xs uppercase tracking-widest border transition-all",
                      selectedColor === color ? "border-black bg-black text-white" : "border-neutral-200 hover:border-black"
                    )}
                  >
                    {color}
                  </button>
                ))}
              </div>
            </div>

            {/* Sizes */}
            <div>
              <div className="flex justify-between items-center mb-4">
                <h4 className="text-xs uppercase tracking-widest font-semibold">Size: {selectedSize}</h4>
                <button className="text-[10px] uppercase tracking-widest border-b border-neutral-300 pb-0.5">Size Guide</button>
              </div>
              <div className="flex gap-3">
                {product.sizes.map(size => (
                  <button 
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    className={cn(
                      "w-12 h-12 flex items-center justify-center text-xs border transition-all",
                      selectedSize === size ? "border-black bg-black text-white" : "border-neutral-200 hover:border-black"
                    )}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            {/* Quantity */}
            <div>
              <h4 className="text-xs uppercase tracking-widest font-semibold mb-4">Quantity</h4>
              <div className="flex items-center border border-neutral-200 w-fit">
                <button onClick={() => setQuantity(Math.max(1, quantity - 1))} className="px-4 py-2 hover:bg-neutral-50">-</button>
                <span className="px-6 py-2 text-sm border-x border-neutral-200">{quantity}</span>
                <button onClick={() => setQuantity(quantity + 1)} className="px-4 py-2 hover:bg-neutral-50">+</button>
              </div>
            </div>
          </div>

          <button 
            onClick={handleAddToCart}
            disabled={isAdding}
            className={cn(
              "w-full py-5 text-xs uppercase tracking-[0.2em] font-semibold transition-all duration-300",
              isAdding ? "bg-neutral-100 text-brand-gray" : "bg-black text-white hover:bg-neutral-800"
            )}
          >
            {isAdding ? "Added to Bag" : "Add to Shopping Bag"}
          </button>

          <div className="mt-12 pt-12 border-t border-neutral-100 space-y-6">
            <div className="flex items-center gap-4 text-xs uppercase tracking-widest">
              <span className="font-semibold">Shipping:</span>
              <span className="text-brand-gray">Free delivery on orders over ₹10,000</span>
            </div>
            <div className="flex items-center gap-4 text-xs uppercase tracking-widest">
              <span className="font-semibold">Returns:</span>
              <span className="text-brand-gray">14-day easy returns policy</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const CartPage = ({ 
  cart, 
  updateQuantity, 
  removeFromCart, 
  setPage 
}: { 
  cart: CartItem[], 
  updateQuantity: (id: string, size: string, color: string, q: number) => void,
  removeFromCart: (id: string, size: string, color: string) => void,
  setPage: (p: Page) => void
}) => {
  const subtotal = cart.reduce((acc, item) => acc + (item.price * item.quantity), 0);
  const shipping = subtotal > 10000 ? 0 : 500;
  const total = subtotal + shipping;

  if (cart.length === 0) {
    return (
      <div className="pt-48 pb-24 px-6 text-center max-w-xl mx-auto">
        <ShoppingBag size={48} className="mx-auto mb-8 text-neutral-200" />
        <h1 className="text-3xl font-serif mb-4">Your bag is empty</h1>
        <p className="text-brand-gray mb-10">Looks like you haven't added anything to your shopping bag yet.</p>
        <button 
          onClick={() => setPage('shop')}
          className="px-10 py-4 bg-black text-white text-xs uppercase tracking-widest font-semibold"
        >
          Start Shopping
        </button>
      </div>
    );
  }

  return (
    <div className="pt-32 pb-24 px-6 max-w-7xl mx-auto">
      <h1 className="text-5xl font-serif mb-16">Shopping Bag</h1>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-16">
        <div className="lg:col-span-2 space-y-8">
          {cart.map((item, idx) => (
            <div key={`${item.id}-${item.selectedSize}-${item.selectedColor}`} className="flex gap-6 pb-8 border-b border-neutral-100">
              <div className="w-24 sm:w-32 aspect-[3/4] bg-neutral-100 overflow-hidden">
                <img src={item.images[0]} alt={item.name} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
              </div>
              <div className="flex-1 flex flex-col">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="text-sm uppercase tracking-wider font-semibold">{item.name}</h3>
                  <p className="text-sm font-medium">₹{(item.price * item.quantity).toLocaleString()}</p>
                </div>
                <div className="text-xs text-brand-gray uppercase tracking-widest space-y-1 mb-6">
                  <p>Size: {item.selectedSize}</p>
                  <p>Color: {item.selectedColor}</p>
                </div>
                <div className="mt-auto flex justify-between items-center">
                  <div className="flex items-center border border-neutral-200">
                    <button 
                      onClick={() => updateQuantity(item.id, item.selectedSize, item.selectedColor, item.quantity - 1)}
                      className="px-3 py-1 hover:bg-neutral-50"
                    >-</button>
                    <span className="px-4 py-1 text-xs border-x border-neutral-200">{item.quantity}</span>
                    <button 
                      onClick={() => updateQuantity(item.id, item.selectedSize, item.selectedColor, item.quantity + 1)}
                      className="px-3 py-1 hover:bg-neutral-50"
                    >+</button>
                  </div>
                  <button 
                    onClick={() => removeFromCart(item.id, item.selectedSize, item.selectedColor)}
                    className="text-[10px] uppercase tracking-widest border-b border-neutral-300 pb-0.5 hover:text-black transition-colors"
                  >
                    Remove
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="bg-neutral-50 p-8 h-fit sticky top-32">
          <h2 className="text-xs uppercase tracking-[0.2em] font-bold mb-8">Order Summary</h2>
          <div className="space-y-4 mb-8">
            <div className="flex justify-between text-sm">
              <span className="text-brand-gray">Subtotal</span>
              <span>₹{subtotal.toLocaleString()}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-brand-gray">Shipping</span>
              <span>{shipping === 0 ? "Free" : `₹${shipping.toLocaleString()}`}</span>
            </div>
            <div className="pt-4 border-t border-neutral-200 flex justify-between font-semibold">
              <span>Total</span>
              <span>₹{total.toLocaleString()}</span>
            </div>
          </div>
          <button 
            onClick={() => setPage('checkout')}
            className="w-full py-5 bg-black text-white text-xs uppercase tracking-[0.2em] font-semibold hover:bg-neutral-800 transition-all"
          >
            Proceed to Checkout
          </button>
          <div className="mt-6 flex items-center justify-center gap-2 text-[10px] text-brand-gray uppercase tracking-widest">
            <span className="w-1.5 h-1.5 bg-green-500 rounded-full"></span>
            Secure Checkout
          </div>
        </div>
      </div>
    </div>
  );
};

const WishlistPage = ({ 
  wishlist, 
  toggleWishlist, 
  setPage, 
  setSelectedProduct 
}: { 
  wishlist: string[], 
  toggleWishlist: (id: string) => void,
  setPage: (p: Page) => void,
  setSelectedProduct: (p: Product) => void
}) => {
  const wishlistedProducts = PRODUCTS.filter(p => wishlist.includes(p.id));

  if (wishlistedProducts.length === 0) {
    return (
      <div className="pt-48 pb-24 px-6 text-center max-w-xl mx-auto">
        <Heart size={48} className="mx-auto mb-8 text-neutral-200" />
        <h1 className="text-3xl font-serif mb-4">Your wishlist is empty</h1>
        <p className="text-brand-gray mb-10">Save your favorite items to keep track of them.</p>
        <button 
          onClick={() => setPage('shop')}
          className="px-10 py-4 bg-black text-white text-xs uppercase tracking-widest font-semibold"
        >
          Discover Collection
        </button>
      </div>
    );
  }

  return (
    <div className="pt-32 pb-24 px-6 max-w-7xl mx-auto">
      <h1 className="text-5xl font-serif mb-16">Wishlist</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-16">
        {wishlistedProducts.map(product => (
          <ProductCard 
            key={product.id} 
            product={product} 
            onClick={() => { setSelectedProduct(product); setPage('product'); }}
            onWishlist={(e) => { e.stopPropagation(); toggleWishlist(product.id); }}
            isWishlisted={true}
          />
        ))}
      </div>
    </div>
  );
};

const AccountPage = () => {
  return (
    <div className="pt-48 pb-24 px-6 max-w-md mx-auto">
      <h1 className="text-4xl font-serif mb-12 text-center">My Account</h1>
      <div className="space-y-6">
        <div>
          <label className="text-[10px] uppercase tracking-widest font-semibold mb-2 block">Email Address</label>
          <input 
            type="email" 
            className="w-full border-b border-neutral-200 py-3 outline-none focus:border-black transition-colors"
            placeholder="Enter your email"
          />
        </div>
        <div>
          <label className="text-[10px] uppercase tracking-widest font-semibold mb-2 block">Password</label>
          <input 
            type="password" 
            className="w-full border-b border-neutral-200 py-3 outline-none focus:border-black transition-colors"
            placeholder="Enter your password"
          />
        </div>
        <button className="w-full py-5 bg-black text-white text-xs uppercase tracking-[0.2em] font-semibold mt-8">
          Sign In
        </button>
        <div className="flex justify-between items-center pt-4 text-[10px] uppercase tracking-widest text-brand-gray font-semibold">
          <button className="hover:text-black">Forgot Password?</button>
          <button className="hover:text-black">Create Account</button>
        </div>
      </div>
    </div>
  );
};

// --- Main App ---

export default function App() {
  const [page, setPage] = useState<Page>('home');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [wishlist, setWishlist] = useState<string[]>([]);

  // Scroll to top on page change
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [page]);

  const addToCart = (item: CartItem) => {
    setCart(prev => {
      const existing = prev.find(i => 
        i.id === item.id && 
        i.selectedSize === item.selectedSize && 
        i.selectedColor === item.selectedColor
      );
      if (existing) {
        return prev.map(i => 
          i === existing ? { ...i, quantity: i.quantity + item.quantity } : i
        );
      }
      return [...prev, item];
    });
  };

  const updateQuantity = (id: string, size: string, color: string, q: number) => {
    if (q < 1) return;
    setCart(prev => prev.map(item => 
      (item.id === id && item.selectedSize === size && item.selectedColor === color) 
        ? { ...item, quantity: q } 
        : item
    ));
  };

  const removeFromCart = (id: string, size: string, color: string) => {
    setCart(prev => prev.filter(item => 
      !(item.id === id && item.selectedSize === size && item.selectedColor === color)
    ));
  };

  const toggleWishlist = (id: string) => {
    setWishlist(prev => 
      prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]
    );
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar 
        currentPage={page} 
        setPage={setPage} 
        cartCount={cart.reduce((acc, i) => acc + i.quantity, 0)}
        wishlistCount={wishlist.length}
      />

      <main className="flex-grow">
        <AnimatePresence mode="wait">
          <motion.div
            key={page}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
          >
            {page === 'home' && <HomePage setPage={setPage} setSelectedProduct={setSelectedProduct} />}
            {page === 'shop' && <ShopPage setPage={setPage} setSelectedProduct={setSelectedProduct} wishlist={wishlist} toggleWishlist={toggleWishlist} />}
            {page === 'product' && selectedProduct && (
              <ProductDetailPage 
                product={selectedProduct} 
                addToCart={addToCart} 
                toggleWishlist={toggleWishlist}
                isWishlisted={wishlist.includes(selectedProduct.id)}
              />
            )}
            {page === 'cart' && <CartPage cart={cart} updateQuantity={updateQuantity} removeFromCart={removeFromCart} setPage={setPage} />}
            {page === 'wishlist' && <WishlistPage wishlist={wishlist} toggleWishlist={toggleWishlist} setPage={setPage} setSelectedProduct={setSelectedProduct} />}
            {page === 'account' && <AccountPage />}
            {page === 'checkout' && (
              <div className="pt-48 pb-24 px-6 text-center max-w-xl mx-auto">
                <h1 className="text-3xl font-serif mb-4">Checkout</h1>
                <p className="text-brand-gray mb-10">This is a demo checkout page. In a real application, this would integrate with a payment gateway.</p>
                <button onClick={() => setPage('home')} className="px-10 py-4 bg-black text-white text-xs uppercase tracking-widest font-semibold">Back to Home</button>
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </main>

      <Footer />
    </div>
  );
}
