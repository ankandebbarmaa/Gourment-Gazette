import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { Search, MapPin, Star, Clock, Heart, Filter, ArrowRight, ShoppingBag, UtensilsCrossed, X, Plus, Minus, Pizza, Soup, Coffee, Salad, Sandwich, Flame, Bell } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { CATEGORIES, RESTAURANTS, FEATURED_ITEMS, MenuItem } from '../data/mockData';
import { cn } from '../lib/utils';
import { motion, AnimatePresence } from 'framer-motion';

export default function Home() {
  const { wishlist, toggleWishlist, addToCart, cart, updateQuantity, user } = useApp();
  const [activeCategory, setActiveCategory] = useState('all');
  const [selectedFood, setSelectedFood] = useState<MenuItem | null>(null);
  const [showNotifications, setShowNotifications] = useState(false);

  const filteredRestaurants = useMemo(() => {
    return RESTAURANTS.filter(r => {
      const matchesCategory = activeCategory === 'all' || 
                            r.category.toLowerCase().includes(activeCategory.toLowerCase()) || 
                            r.menu.some(m => m.category.toLowerCase() === activeCategory.toLowerCase());
      return matchesCategory;
    });
  }, [activeCategory]);

  const cartCount = cart.reduce((acc, item) => acc + item.quantity, 0);

  const getAvatar = () => {
    if (user?.role === 'restaurant') return "https://api.dicebear.com/7.x/shapes/svg?seed=restaurant";
    if (user?.role === 'delivery') return "https://api.dicebear.com/7.x/shapes/svg?seed=delivery";
    return user?.gender === 'female' 
      ? "https://api.dicebear.com/7.x/avataaars/svg?seed=Felix" 
      : "https://api.dicebear.com/7.x/avataaars/svg?seed=Aneka";
  };

  return (
    <div className="min-h-screen bg-brand-cream pb-32 relative overflow-hidden">
      {/* Decorative Background Elements */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-brand-primary/5 rounded-full -mr-64 -mt-64 blur-[120px] pointer-events-none"></div>
      <div className="absolute top-1/2 left-0 w-[300px] h-[300px] bg-brand-accent/10 rounded-full -ml-32 blur-[100px] pointer-events-none"></div>
      <div className="absolute bottom-0 right-1/4 w-[400px] h-[400px] bg-brand-primary/5 rounded-full blur-[120px] pointer-events-none"></div>

      {/* Header */}
      <header className="p-6 flex justify-between items-center sticky top-0 bg-brand-cream/60 backdrop-blur-xl z-40 max-w-7xl mx-auto w-full">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 bg-brand-primary rounded-2xl flex items-center justify-center text-white shadow-xl shadow-brand-primary/20">
            <UtensilsCrossed size={28} />
          </div>
          <div>
            <h1 className="text-2xl font-black text-brand-primary tracking-tighter leading-none">ZEST</h1>
            <div className="flex items-center gap-1 text-[10px] font-bold text-brand-dark/40 uppercase tracking-widest mt-1">
              <MapPin size={10} className="text-brand-primary" />
              <span>Mumbai, India</span>
            </div>
          </div>
        </div>
        <div className="flex items-center gap-4 relative">
          <button 
            onClick={() => setShowNotifications(!showNotifications)}
            className={cn(
              "w-12 h-12 bg-white rounded-2xl flex items-center justify-center border-2 shadow-lg active:scale-90 transition-all relative group",
              showNotifications ? "border-brand-primary text-brand-primary" : "border-brand-primary/5 text-brand-dark/40 hover:text-brand-primary"
            )}
          >
            <Bell size={24} />
            <span className="absolute top-3 right-3 w-2.5 h-2.5 bg-brand-primary rounded-full border-2 border-white group-hover:animate-ping"></span>
          </button>

          <AnimatePresence>
            {showNotifications && (
              <motion.div 
                initial={{ opacity: 0, y: 10, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 10, scale: 0.95 }}
                className="absolute top-full right-0 mt-4 w-72 bg-white rounded-[32px] shadow-2xl border border-brand-dark/5 overflow-hidden z-50"
              >
                <div className="p-6 text-center">
                  <div className="w-16 h-16 bg-brand-dark/5 rounded-full flex items-center justify-center mx-auto mb-4 text-brand-dark/20">
                    <Bell size={32} />
                  </div>
                  <h3 className="text-sm font-black text-brand-dark mb-1">No Notifications</h3>
                  <p className="text-[10px] font-bold text-brand-dark/40 uppercase tracking-widest">You have zero messages</p>
                </div>
                <div className="bg-brand-dark/5 p-4 text-center">
                  <button 
                    onClick={() => setShowNotifications(false)}
                    className="text-[10px] font-black text-brand-primary uppercase tracking-widest hover:underline"
                  >
                    Close
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          <Link to="/profile" className="w-12 h-12 rounded-2xl overflow-hidden border-2 border-brand-primary/20 shadow-lg active:scale-90 transition-transform bg-white p-0.5">
            <img src={getAvatar()} alt="Profile" className="w-full h-full object-cover rounded-xl" />
          </Link>
        </div>
      </header>

      <div className="max-w-7xl mx-auto w-full relative z-10">
        {/* Welcome Section */}
        <div className="px-6 py-8">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-7xl font-black text-brand-dark leading-[0.9] tracking-tighter mb-4"
          >
            WHAT'S ON YOUR <br />
            <span className="text-brand-primary italic">MIND</span> TODAY?
          </motion.h2>
          <p className="text-brand-dark/40 text-sm font-medium uppercase tracking-widest italic">Discover the best food & drinks in Mumbai</p>
        </div>

        {/* Search Section */}
        <div className="px-6 mb-12 relative">
          <Link to="/search" className="relative group max-w-2xl mx-auto block">
            <div className="absolute inset-0 bg-brand-primary/10 blur-2xl rounded-[32px] group-hover:bg-brand-primary/20 transition-all"></div>
            <div className="relative">
              <Search className="absolute left-6 top-1/2 -translate-y-1/2 text-brand-dark/30 group-hover:text-brand-primary transition-colors" size={22} />
              <div className="w-full bg-white border-2 border-transparent rounded-[32px] py-6 pl-16 pr-6 text-brand-dark/40 shadow-2xl shadow-brand-dark/5 text-lg font-medium">
                Search for biryani, pizza, or spice...
              </div>
              <button className="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-brand-dark text-white rounded-2xl flex items-center justify-center shadow-lg active:scale-90 transition-transform">
                <Filter size={20} />
              </button>
            </div>
          </Link>
        </div>

        {/* Categories */}
        <div className="mb-12">
          <div className="px-6 mb-6 text-center">
            <h3 className="text-[10px] font-bold uppercase tracking-[0.3em] text-brand-primary mb-1">Explore</h3>
            <h2 className="text-3xl font-black text-brand-dark leading-none">Categories</h2>
          </div>
          <div className="flex gap-6 overflow-x-auto px-6 hide-scrollbar justify-center">
            <button 
              onClick={() => setActiveCategory('all')}
              className={cn(
                "flex flex-col items-center gap-3 shrink-0 transition-all",
                activeCategory === 'all' ? "scale-110" : "opacity-60 grayscale hover:opacity-100 hover:grayscale-0"
              )}
            >
              <div className={cn(
                "w-20 h-20 rounded-[28px] flex items-center justify-center shadow-xl transition-all duration-500",
                activeCategory === 'all' ? "bg-brand-primary text-white ring-8 ring-brand-primary/10" : "bg-white text-brand-dark"
              )}>
                <UtensilsCrossed size={28} />
              </div>
              <span className="text-[10px] font-bold uppercase tracking-widest">All</span>
            </button>
            {CATEGORIES.map(cat => (
              <button 
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={cn(
                  "flex flex-col items-center gap-3 shrink-0 transition-all",
                  activeCategory === cat.id ? "scale-110" : "opacity-60 grayscale hover:opacity-100 hover:grayscale-0"
                )}
              >
                <div className={cn(
                  "w-20 h-20 rounded-[28px] flex items-center justify-center shadow-xl transition-all duration-500",
                  activeCategory === cat.id ? "bg-brand-primary text-white ring-8 ring-brand-primary/10" : "bg-white text-brand-dark"
                )}>
                  {cat.icon}
                </div>
                <span className="text-[10px] font-bold uppercase tracking-widest">{cat.name}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Top Picks for Category */}
        {activeCategory !== 'all' && (
          <section className="mb-12">
            <div className="px-6 mb-6">
              <h2 className="text-[10px] font-bold uppercase tracking-[0.3em] text-brand-primary mb-1">Top Picks</h2>
              <h3 className="text-3xl font-black text-brand-dark leading-none">Best of {activeCategory}</h3>
            </div>
            <div className="flex gap-6 overflow-x-auto px-6 hide-scrollbar py-4">
              {RESTAURANTS.flatMap(r => r.menu)
                .filter(m => m.category.toLowerCase().includes(activeCategory.toLowerCase()))
                .slice(0, 4)
                .map(item => (
                  <FeaturedCard 
                    key={item.id} 
                    item={item} 
                    onSelect={() => setSelectedFood(item)}
                    onAdd={() => addToCart(item, RESTAURANTS[0])}
                    cartItem={cart.find(i => i.id === item.id)}
                    onUpdate={(delta) => updateQuantity(item.id, delta)}
                  />
                ))}
            </div>
          </section>
        )}

        {/* Featured Items */}
        <section className="mb-12">
          <div className="px-6 flex justify-between items-end mb-6">
            <div>
              <h2 className="text-[10px] font-bold uppercase tracking-[0.3em] text-brand-primary mb-1">Chef's Special</h2>
              <h3 className="text-3xl font-black text-brand-dark leading-none">Trending Now</h3>
            </div>
            <button className="text-[10px] font-bold uppercase tracking-widest text-brand-dark/40 flex items-center gap-1 group">
              View All <ArrowRight size={12} className="group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
          <div className="flex gap-6 overflow-x-auto px-6 hide-scrollbar py-4">
            {FEATURED_ITEMS.map(item => (
              <FeaturedCard 
                key={item.id} 
                item={item} 
                onSelect={() => setSelectedFood(item)}
                onAdd={() => addToCart(item, RESTAURANTS[0])}
                cartItem={cart.find(i => i.id === item.id)}
                onUpdate={(delta) => updateQuantity(item.id, delta)}
              />
            ))}
          </div>
        </section>

        {/* Restaurants List */}
        <section className="px-6">
          <div className="flex justify-between items-end mb-8">
            <div>
              <h2 className="text-[10px] font-bold uppercase tracking-[0.3em] text-brand-primary mb-1">Local Favorites</h2>
              <h3 className="text-3xl font-black text-brand-dark leading-none">Nearby Kitchens</h3>
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredRestaurants.map(res => (
              <RestaurantCard 
                key={res.id} 
                restaurant={res} 
                isWishlisted={wishlist.includes(res.id)}
                onToggleWishlist={() => toggleWishlist(res.id)}
              />
            ))}
          </div>
        </section>
      </div>

      {/* Food Detail Modal */}
      <AnimatePresence>
        {selectedFood && (
          <FoodDetailModal 
            item={selectedFood} 
            onClose={() => setSelectedFood(null)} 
            onAdd={() => {
              addToCart(selectedFood, RESTAURANTS[0]);
              setSelectedFood(null);
            }}
          />
        )}
      </AnimatePresence>

      {/* Floating Cart Button */}
      <AnimatePresence>
        {cartCount > 0 && (
          <motion.div 
            initial={{ y: 100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 100, opacity: 0 }}
            className="fixed bottom-24 left-1/2 -translate-x-1/2 z-50 w-[90%] max-w-md"
          >
            <Link 
              to="/cart"
              className="bg-brand-dark text-white rounded-full p-2 flex items-center justify-between shadow-2xl border border-white/10 group active:scale-95 transition-transform"
            >
              <div className="flex items-center gap-3 ml-4">
                <div className="relative">
                  <ShoppingBag size={20} />
                  <span className="absolute -top-2 -right-2 bg-brand-primary text-white text-[10px] font-bold w-5 h-5 rounded-full flex items-center justify-center border-2 border-brand-dark">
                    {cartCount}
                  </span>
                </div>
                <div className="text-left">
                  <p className="text-[10px] font-bold uppercase tracking-widest text-white/60">Checkout</p>
                  <p className="text-sm font-bold">₹{cart.reduce((acc, item) => acc + item.price * item.quantity, 0)}</p>
                </div>
              </div>
              <div className="bg-brand-primary px-6 py-3 rounded-full text-xs font-bold uppercase tracking-widest flex items-center gap-2">
                View Cart <ArrowRight size={14} />
              </div>
            </Link>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

const FeaturedCard = ({ item, onSelect, onAdd, cartItem, onUpdate }: any) => (
  <div className="relative w-72 shrink-0 group">
    <div className="relative h-96 rounded-[40px] overflow-hidden shadow-2xl border border-white/20">
      <img 
        src={item.image} 
        alt={item.name} 
        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 cursor-pointer"
        onClick={onSelect}
      />
      <div className="absolute inset-0 bg-gradient-to-t from-brand-dark via-brand-dark/20 to-transparent opacity-80" />
      <div className="absolute inset-0 bg-gradient-to-br from-brand-primary/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
      
      <div className="absolute top-6 left-6 flex gap-2">
        {item.isSeasonal && (
          <span className="bg-brand-primary text-white text-[8px] font-bold px-3 py-1 rounded-full uppercase tracking-widest shadow-lg">Seasonal</span>
        )}
        {item.isPopular && (
          <span className="bg-brand-accent text-brand-dark text-[8px] font-bold px-3 py-1 rounded-full uppercase tracking-widest shadow-lg">Popular</span>
        )}
      </div>

      <div className="absolute bottom-6 left-6 right-6">
        <h4 className="text-white text-2xl font-black mb-1 tracking-tight">{item.name}</h4>
        <div className="flex items-center justify-between">
          <span className="text-brand-primary text-xl font-black">₹{item.price}</span>
          {cartItem ? (
            <div className="bg-white rounded-xl flex items-center gap-3 p-1 shadow-lg">
              <button onClick={() => onUpdate(-1)} className="w-8 h-8 flex items-center justify-center text-brand-primary hover:bg-brand-accent/20 rounded-lg transition-colors">
                <Minus size={14} />
              </button>
              <span className="text-xs font-bold text-brand-dark">{cartItem.quantity}</span>
              <button onClick={() => onUpdate(1)} className="w-8 h-8 flex items-center justify-center text-brand-primary hover:bg-brand-accent/20 rounded-lg transition-colors">
                <Plus size={14} />
              </button>
            </div>
          ) : (
            <button 
              onClick={onAdd}
              className="w-12 h-12 bg-brand-primary text-white rounded-2xl flex items-center justify-center shadow-xl shadow-brand-primary/30 active:scale-90 transition-transform hover:bg-white hover:text-brand-primary"
            >
              <Plus size={24} />
            </button>
          )}
        </div>
      </div>
    </div>
  </div>
);

const RestaurantCard = ({ restaurant, isWishlisted, onToggleWishlist }: any) => (
  <Link to={`/restaurant/${restaurant.id}`} className="group block">
    <div className="relative h-72 rounded-[48px] overflow-hidden mb-6 shadow-2xl shadow-brand-dark/10 border border-white/20">
      <img 
        src={restaurant.image} 
        alt={restaurant.name} 
        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" 
      />
      <div className="absolute inset-0 bg-gradient-to-t from-brand-dark/80 via-transparent to-transparent" />
      <div className="absolute inset-0 bg-gradient-to-tr from-brand-primary/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
      
      <button 
        onClick={(e) => {
          e.preventDefault();
          onToggleWishlist();
        }}
        className="absolute top-6 right-6 w-12 h-12 bg-white/90 backdrop-blur-md rounded-2xl flex items-center justify-center text-brand-primary shadow-xl active:scale-90 transition-transform"
      >
        <Heart size={24} fill={isWishlisted ? "currentColor" : "none"} />
      </button>

      <div className="absolute bottom-6 left-6 flex gap-3">
        <div className="bg-white/95 backdrop-blur-sm px-4 py-2 rounded-2xl flex items-center gap-2 shadow-lg">
          <Star size={14} className="text-brand-primary fill-brand-primary" />
          <span className="text-xs font-bold text-brand-dark">{restaurant.rating}</span>
        </div>
        <div className="bg-white/95 backdrop-blur-sm px-4 py-2 rounded-2xl flex items-center gap-2 shadow-lg">
          <Clock size={14} className="text-brand-primary" />
          <span className="text-xs font-bold text-brand-dark">{restaurant.deliveryTime}</span>
        </div>
      </div>
    </div>
    <div className="px-4">
      <div className="flex justify-between items-start mb-2">
        <h4 className="text-2xl font-black text-brand-dark group-hover:text-brand-primary transition-colors tracking-tight">{restaurant.name}</h4>
        <span className="text-xs font-bold text-brand-primary uppercase tracking-widest bg-brand-primary/5 px-3 py-1 rounded-full">{restaurant.priceRange}</span>
      </div>
      <p className="text-[10px] text-brand-dark/40 font-bold uppercase tracking-[0.2em]">{restaurant.category}</p>
    </div>
  </Link>
);

const FoodDetailModal = ({ item, onClose, onAdd }: { item: MenuItem; onClose: () => void; onAdd: () => void }) => (
  <div className="fixed inset-0 z-[100] flex items-end justify-center">
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose} className="absolute inset-0 bg-black/60 backdrop-blur-sm" />
    <motion.div 
      initial={{ y: '100%' }} 
      animate={{ y: 0 }} 
      exit={{ y: '100%' }} 
      transition={{ type: 'spring', damping: 25, stiffness: 200 }}
      className="relative w-full max-w-md bg-brand-cream rounded-t-[40px] overflow-hidden shadow-2xl"
    >
      <div className="relative h-72">
        <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
        <button onClick={onClose} className="absolute top-6 right-6 w-10 h-10 bg-white/80 backdrop-blur-md rounded-full flex items-center justify-center text-brand-dark shadow-lg"><X size={20} /></button>
      </div>
      <div className="p-8">
        <div className="flex justify-between items-start mb-4">
          <div>
            <span className="text-[10px] font-bold text-brand-primary uppercase tracking-widest mb-1 block">{item.category}</span>
            <h2 className="text-3xl font-bold text-brand-dark">{item.name}</h2>
          </div>
          <span className="text-2xl font-black text-brand-primary">₹{item.price}</span>
        </div>
        <p className="text-brand-dark/60 text-sm leading-relaxed mb-8 italic">
          {item.description}
          <br /><br />
          Ingredients: Freshly sourced seasonal produce, artisanal spices, and the chef's secret touch.
        </p>
        <button onClick={onAdd} className="w-full py-5 editorial-gradient rounded-full text-white font-bold text-lg shadow-lg shadow-brand-primary/30 flex items-center justify-center gap-2 active:scale-95 transition-transform">
          <ShoppingBag size={20} /> Add to Order
        </button>
      </div>
    </motion.div>
  </div>
);
