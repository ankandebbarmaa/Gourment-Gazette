import React, { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search as SearchIcon, ArrowLeft, Star, Clock, Heart, Filter, ShoppingBag, X, Plus, Minus, UtensilsCrossed } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { RESTAURANTS, MenuItem } from '../data/mockData';
import { cn } from '../lib/utils';
import { motion, AnimatePresence } from 'framer-motion';

export default function Search() {
  const { wishlist, toggleWishlist, addToCart, cart, updateQuantity } = useApp();
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedFood, setSelectedFood] = useState<MenuItem | null>(null);

  const searchResults = useMemo(() => {
    if (!searchQuery.trim()) return [];
    
    const query = searchQuery.toLowerCase();
    const results: { type: 'restaurant' | 'food'; data: any; restaurant?: any }[] = [];

    RESTAURANTS.forEach(r => {
      if (r.name.toLowerCase().includes(query) || r.category.toLowerCase().includes(query)) {
        results.push({ type: 'restaurant', data: r });
      }
      r.menu.forEach(m => {
        if (m.name.toLowerCase().includes(query) || m.category.toLowerCase().includes(query)) {
          results.push({ type: 'food', data: m, restaurant: r });
        }
      });
    });

    return results;
  }, [searchQuery]);

  const cartCount = cart.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <div className="min-h-screen bg-brand-cream pb-32">
      <header className="p-6 sticky top-0 bg-brand-cream/80 backdrop-blur-md z-40 max-w-7xl mx-auto w-full">
        <div className="flex items-center gap-4 mb-6">
          <button 
            onClick={() => navigate(-1)}
            className="w-10 h-10 bg-white rounded-full flex items-center justify-center text-brand-dark shadow-sm border border-brand-dark/5"
          >
            <ArrowLeft size={20} />
          </button>
          <h1 className="text-2xl font-black text-brand-dark tracking-tighter">SEARCH</h1>
        </div>

        <div className="relative group">
          <div className="absolute inset-0 bg-brand-primary/10 blur-xl rounded-2xl group-focus-within:bg-brand-primary/20 transition-all"></div>
          <div className="relative">
            <SearchIcon className="absolute left-4 top-1/2 -translate-y-1/2 text-brand-dark/30 group-focus-within:text-brand-primary transition-colors" size={20} />
            <input 
              type="text" 
              placeholder="Search for food, restaurants, or cuisines..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              autoFocus
              className="w-full bg-white border-2 border-transparent rounded-2xl py-4 pl-12 pr-4 text-brand-dark shadow-lg focus:border-brand-primary/20 outline-none transition-all placeholder:text-brand-dark/20"
            />
            {searchQuery && (
              <button 
                onClick={() => setSearchQuery('')}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-brand-dark/20 hover:text-brand-dark"
              >
                <X size={18} />
              </button>
            )}
          </div>
        </div>
      </header>

      <div className="px-6 max-w-7xl mx-auto w-full">
        {!searchQuery ? (
          <div className="py-20 text-center">
            <div className="w-20 h-20 bg-brand-primary/10 rounded-full flex items-center justify-center mx-auto mb-6 text-brand-primary">
              <SearchIcon size={40} />
            </div>
            <h3 className="text-xl font-black text-brand-dark mb-2">Find your next meal</h3>
            <p className="text-brand-dark/40 text-sm font-medium">Search for restaurants, dishes, or cuisines</p>
            
            <div className="mt-12">
              <p className="text-[10px] font-bold uppercase tracking-widest text-brand-dark/40 mb-4">Popular Searches</p>
              <div className="flex flex-wrap justify-center gap-2">
                {['Pizza', 'Biryani', 'Burger', 'Sushi', 'Pasta', 'Desserts'].map(s => (
                  <button 
                    key={s}
                    onClick={() => setSearchQuery(s)}
                    className="px-4 py-2 bg-white rounded-full text-xs font-bold text-brand-dark border border-brand-dark/5 hover:border-brand-primary hover:text-brand-primary transition-all"
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>
          </div>
        ) : searchResults.length === 0 ? (
          <div className="py-20 text-center">
            <div className="w-20 h-20 bg-brand-dark/5 rounded-full flex items-center justify-center mx-auto mb-6 text-brand-dark/20">
              <X size={40} />
            </div>
            <h3 className="text-xl font-black text-brand-dark mb-2">No results found</h3>
            <p className="text-brand-dark/40 text-sm font-medium">We couldn't find anything matching "{searchQuery}"</p>
          </div>
        ) : (
          <div className="space-y-8">
            {/* Restaurants Section */}
            {searchResults.some(r => r.type === 'restaurant') && (
              <section>
                <h3 className="text-[10px] font-bold uppercase tracking-widest text-brand-dark/40 mb-4">Restaurants</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  {searchResults.filter(r => r.type === 'restaurant').map(res => (
                    <div 
                      key={res.data.id}
                      onClick={() => navigate(`/restaurant/${res.data.id}`)}
                      className="bg-white rounded-3xl p-4 flex items-center gap-4 shadow-sm border border-brand-dark/5 cursor-pointer hover:shadow-md transition-all group"
                    >
                      <img src={res.data.image} alt={res.data.name} className="w-20 h-20 rounded-2xl object-cover" />
                      <div className="flex-1">
                        <h4 className="font-black text-brand-dark group-hover:text-brand-primary transition-colors">{res.data.name}</h4>
                        <div className="flex items-center gap-2 text-[10px] font-bold text-brand-dark/40 uppercase tracking-widest mt-1">
                          <Star size={10} className="text-brand-primary fill-brand-primary" />
                          <span>{res.data.rating}</span>
                          <span>•</span>
                          <span>{res.data.deliveryTime}</span>
                        </div>
                        <p className="text-[10px] text-brand-primary font-bold uppercase tracking-widest mt-1">{res.data.category}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* Food Items Section */}
            {searchResults.some(r => r.type === 'food') && (
              <section>
                <h3 className="text-[10px] font-bold uppercase tracking-widest text-brand-dark/40 mb-4">Dishes</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {searchResults.filter(r => r.type === 'food').map(item => (
                    <div 
                      key={item.data.id}
                      className="bg-white rounded-3xl p-4 flex items-center gap-4 shadow-sm border border-brand-dark/5"
                    >
                      <img 
                        src={item.data.image} 
                        alt={item.data.name} 
                        className="w-20 h-20 rounded-2xl object-cover cursor-pointer"
                        onClick={() => setSelectedFood(item.data)}
                      />
                      <div className="flex-1 min-w-0">
                        <div className="flex justify-between items-start mb-1">
                          <h4 className="font-black text-brand-dark text-sm truncate">{item.data.name}</h4>
                          <span className="text-brand-primary font-black text-sm">₹{item.data.price}</span>
                        </div>
                        <p className="text-[10px] text-brand-dark/40 font-bold uppercase tracking-widest mb-2 truncate">from {item.restaurant.name}</p>
                        <button 
                          onClick={() => addToCart(item.data, item.restaurant)}
                          className="w-full py-2 bg-brand-primary/10 text-brand-primary rounded-xl text-[10px] font-bold uppercase tracking-widest hover:bg-brand-primary hover:text-white transition-all"
                        >
                          Add to Cart
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            )}
          </div>
        )}
      </div>

      {/* Food Detail Modal */}
      <AnimatePresence>
        {selectedFood && (
          <FoodDetailModal 
            item={selectedFood} 
            onClose={() => setSelectedFood(null)} 
            onAdd={() => {
              const restaurant = RESTAURANTS.find(r => r.menu.some(m => m.id === selectedFood.id));
              if (restaurant) addToCart(selectedFood, restaurant);
              setSelectedFood(null);
            }}
          />
        )}
      </AnimatePresence>
    </div>
  );
}

const FoodDetailModal = ({ item, onClose, onAdd }: { item: MenuItem; onClose: () => void; onAdd: () => void }) => (
  <div className="fixed inset-0 z-[100] flex items-end justify-center">
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose} className="absolute inset-0 bg-black/60 backdrop-blur-sm" />
    <motion.div 
      initial={{ y: '100%' }} 
      animate={{ y: 0 }} 
      exit={{ y: '100%' }} 
      className="relative w-full max-w-md bg-brand-cream rounded-t-[40px] overflow-hidden shadow-2xl"
    >
      <div className="relative h-64">
        <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
        <button onClick={onClose} className="absolute top-4 right-4 w-10 h-10 bg-white/80 backdrop-blur-md rounded-full flex items-center justify-center text-brand-dark shadow-lg"><X size={20} /></button>
      </div>
      <div className="p-8">
        <div className="flex justify-between items-start mb-4">
          <div>
            <span className="text-[10px] font-bold text-brand-primary uppercase tracking-widest mb-1 block">{item.category}</span>
            <h2 className="text-2xl font-black text-brand-dark">{item.name}</h2>
          </div>
          <span className="text-xl font-black text-brand-primary">₹{item.price}</span>
        </div>
        <p className="text-brand-dark/60 text-sm leading-relaxed mb-8 italic">{item.description}</p>
        <button onClick={onAdd} className="w-full py-4 bg-brand-primary rounded-full text-white font-bold text-lg shadow-lg active:scale-95 transition-transform">
          Add to Order
        </button>
      </div>
    </motion.div>
  </div>
);
