import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { UtensilsCrossed, Package, TrendingUp, Settings, LogOut, Plus, Clock, CheckCircle, Power, X, Image as ImageIcon, User, BarChart3 } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { useNavigate } from 'react-router-dom';
import { cn } from '../lib/utils';
import AnalyticsModal from '../components/AnalyticsModal';

export default function RestaurantDashboard() {
  const { user, logout, isOnline, toggleOnline, stats, restaurantMenu, addMenuItem } = useApp();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<'home' | 'profile'>('home');
  const [showAddModal, setShowAddModal] = useState(false);
  const [showAnalytics, setShowAnalytics] = useState(false);
  const [newItem, setNewItem] = useState({
    name: '',
    description: '',
    price: '',
    category: 'Main Course',
    image: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&q=80&w=800'
  });

  const handleLogout = () => {
    logout();
    navigate('/auth');
  };

  const handleAddItem = (e: React.FormEvent) => {
    e.preventDefault();
    addMenuItem({
      name: newItem.name,
      description: newItem.description,
      price: Number(newItem.price),
      category: newItem.category,
      image: newItem.image
    });
    setShowAddModal(false);
    setNewItem({ name: '', description: '', price: '', category: 'Main Course', image: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&q=80&w=800' });
  };

  return (
    <div className="min-h-screen bg-brand-cream flex flex-col md:flex-row">
      {/* Sidebar - Desktop Only */}
      <aside className="hidden md:flex w-64 bg-brand-dark text-white p-6 flex-col sticky top-0 h-screen">
        <div className="flex items-center gap-3 mb-12">
          <div className="w-10 h-10 bg-brand-primary rounded-xl flex items-center justify-center">
            <UtensilsCrossed size={24} />
          </div>
          <h1 className="text-xl font-black tracking-tighter">ZEST</h1>
        </div>

        <nav className="flex-1 space-y-2">
          <button
            onClick={() => setActiveTab('home')}
            className={cn(
              "w-full flex items-center gap-4 p-4 rounded-2xl transition-all",
              activeTab === 'home' ? "bg-brand-primary text-white shadow-lg" : "text-white/40 hover:text-white hover:bg-white/5"
            )}
          >
            <Package size={20} />
            <span className="font-bold text-sm uppercase tracking-widest">Home</span>
          </button>
          <button
            onClick={() => setActiveTab('profile')}
            className={cn(
              "w-full flex items-center gap-4 p-4 rounded-2xl transition-all",
              activeTab === 'profile' ? "bg-brand-primary text-white shadow-lg" : "text-white/40 hover:text-white hover:bg-white/5"
            )}
          >
            <User size={20} />
            <span className="font-bold text-sm uppercase tracking-widest">Profile</span>
          </button>
        </nav>

        <button 
          onClick={handleLogout}
          className="flex items-center gap-4 p-4 text-white/40 hover:text-red-400 transition-colors mt-auto"
        >
          <LogOut size={20} />
          <span className="font-bold text-sm uppercase tracking-widest">Logout</span>
        </button>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-4 md:p-12 overflow-y-auto pb-32 md:pb-12">
        {/* Mobile Header */}
        <header className="flex md:hidden justify-between items-center mb-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-brand-primary rounded-xl flex items-center justify-center text-white">
              <UtensilsCrossed size={20} />
            </div>
            <h1 className="text-xl font-black tracking-tighter text-brand-primary">ZEST</h1>
          </div>
          <button onClick={handleLogout} className="p-2 bg-brand-dark/5 rounded-full text-brand-dark/40">
            <LogOut size={20} />
          </button>
        </header>

        {activeTab === 'home' ? (
          <>
            <header className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-12">
              <div>
                <h2 className="text-3xl md:text-4xl font-black text-brand-dark mb-2">Restaurant Dashboard</h2>
                <p className="text-brand-dark/40 font-medium">Welcome back, {user?.name || 'Partner'}</p>
              </div>
              <div className="flex flex-wrap items-center gap-4 w-full md:w-auto">
                <button 
                  onClick={toggleOnline}
                  className={cn(
                    "flex-1 md:flex-none flex items-center justify-center gap-3 px-6 py-3 rounded-full font-bold text-sm transition-all",
                    isOnline 
                      ? "bg-green-500 text-white shadow-lg shadow-green-500/20" 
                      : "bg-brand-dark/10 text-brand-dark/40"
                  )}
                >
                  <Power size={18} />
                  {isOnline ? 'ONLINE' : 'OFFLINE'}
                </button>
                <button 
                  onClick={() => setShowAnalytics(true)}
                  className="flex-1 md:flex-none bg-brand-dark text-white px-6 py-3 rounded-full font-bold text-sm flex items-center justify-center gap-2 shadow-lg active:scale-95 transition-transform"
                >
                  <BarChart3 size={18} /> ANALYTICS
                </button>
                <button 
                  onClick={() => setShowAddModal(true)}
                  className="flex-1 md:flex-none bg-brand-primary text-white px-6 py-3 rounded-full font-bold text-sm flex items-center justify-center gap-2 shadow-lg shadow-brand-primary/20 active:scale-95 transition-transform"
                >
                  <Plus size={18} /> ADD ITEM
                </button>
              </div>
            </header>

            {/* Stats */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 md:gap-8 mb-12">
              {[
                { label: 'Total Orders', value: stats.orders, icon: <Package className="text-blue-500" /> },
                { label: 'Total Earnings', value: `₹${stats.earnings}`, icon: <TrendingUp className="text-green-500" /> },
                { label: 'Deliveries', value: stats.deliveries, icon: <Clock className="text-orange-500" /> },
              ].map((stat) => (
                <div key={stat.label} className="bg-white p-6 md:p-8 rounded-[32px] md:rounded-[40px] shadow-sm border border-brand-dark/5">
                  <div className="flex justify-between items-start mb-4">
                    <div className="p-3 bg-brand-dark/5 rounded-2xl">{stat.icon}</div>
                  </div>
                  <p className="text-brand-dark/40 text-[10px] md:text-sm font-bold uppercase tracking-widest mb-1">{stat.label}</p>
                  <h3 className="text-2xl md:text-3xl font-black text-brand-dark">{stat.value}</h3>
                </div>
              ))}
            </div>

            {/* Menu Items */}
            <div className="bg-white rounded-[32px] md:rounded-[40px] shadow-sm border border-brand-dark/5 p-6 md:p-10">
              <h3 className="text-xl md:text-2xl font-black text-brand-dark mb-6 md:mb-8">Your Menu Items</h3>
              {restaurantMenu.length === 0 ? (
                <div className="text-center py-12 md:py-20">
                  <div className="w-16 h-16 md:w-20 md:h-20 bg-brand-cream rounded-full flex items-center justify-center mx-auto mb-4 text-brand-dark/20">
                    <UtensilsCrossed size={32} />
                  </div>
                  <p className="text-brand-dark/40 text-xs md:text-sm font-bold uppercase tracking-widest">No items added yet</p>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
                  {restaurantMenu.map((item) => (
                    <div key={item.id} className="flex items-center gap-4 md:gap-6 p-3 md:p-4 bg-brand-cream/50 rounded-2xl md:rounded-3xl border border-brand-dark/5">
                      <img src={item.image} alt={item.name} className="w-20 h-20 md:w-24 md:h-24 rounded-xl md:rounded-2xl object-cover shrink-0" />
                      <div className="flex-1 min-w-0">
                        <div className="flex justify-between items-start mb-1 gap-2">
                          <h4 className="font-black text-brand-dark text-sm md:text-base truncate">{item.name}</h4>
                          <span className="text-brand-primary font-black text-sm shrink-0">₹{item.price}</span>
                        </div>
                        <p className="text-[10px] md:text-xs text-brand-dark/60 line-clamp-2 italic mb-2">{item.description}</p>
                        <span className="text-[8px] md:text-[10px] font-bold uppercase tracking-widest text-brand-dark/40 bg-white px-2 md:px-3 py-0.5 md:py-1 rounded-full">{item.category}</span>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </>
        ) : (
          <div className="max-w-2xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-black text-brand-dark mb-8 md:mb-12">Restaurant Profile</h2>
            <div className="bg-white rounded-[32px] md:rounded-[40px] p-6 md:p-10 shadow-sm border border-brand-dark/5 space-y-8">
              <div className="flex flex-col md:flex-row items-center md:items-start gap-6 md:gap-8 text-center md:text-left">
                <div className="w-24 h-24 md:w-32 md:h-32 rounded-full overflow-hidden border-4 border-brand-primary/20 bg-white p-2 shrink-0">
                  <img src="https://api.dicebear.com/7.x/shapes/svg?seed=restaurant" alt="Avatar" className="w-full h-full object-cover" />
                </div>
                <div>
                  <h3 className="text-xl md:text-2xl font-black text-brand-dark">{user?.name}</h3>
                  <p className="text-brand-dark/40 font-medium text-sm">{user?.email}</p>
                  <span className="inline-block mt-2 px-4 py-1 bg-brand-primary text-white text-[10px] font-bold uppercase tracking-widest rounded-full">Restaurant Partner</span>
                </div>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
                <div className="space-y-2">
                  <label className="text-[10px] font-bold uppercase tracking-widest text-brand-dark/40">Restaurant Name</label>
                  <div className="p-4 bg-brand-cream rounded-2xl font-bold text-brand-dark text-sm">{user?.name}</div>
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-bold uppercase tracking-widest text-brand-dark/40">Contact Email</label>
                  <div className="p-4 bg-brand-cream rounded-2xl font-bold text-brand-dark text-sm">{user?.email}</div>
                </div>
              </div>

              <div className="pt-8 border-t border-brand-dark/5">
                <button className="w-full py-4 md:py-5 bg-brand-dark text-white rounded-full font-bold text-base md:text-lg shadow-xl active:scale-95 transition-transform">
                  Update Profile Settings
                </button>
              </div>
            </div>
          </div>
        )}
      </main>

      {/* Add Item Modal */}
      <AnimatePresence>
        {showAddModal && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-6">
            <motion.div 
              initial={{ opacity: 0 }} 
              animate={{ opacity: 1 }} 
              exit={{ opacity: 0 }} 
              onClick={() => setShowAddModal(false)} 
              className="absolute inset-0 bg-black/60 backdrop-blur-sm" 
            />
            <motion.div 
              initial={{ scale: 0.9, opacity: 0 }} 
              animate={{ scale: 1, opacity: 1 }} 
              exit={{ scale: 0.9, opacity: 0 }} 
              className="relative w-full max-w-md bg-white rounded-3xl md:rounded-[40px] overflow-hidden shadow-2xl p-6 md:p-10"
            >
              <div className="flex justify-between items-center mb-6 md:mb-8">
                <h3 className="text-xl md:text-2xl font-black text-brand-dark">Add New Item</h3>
                <button onClick={() => setShowAddModal(false)} className="text-brand-dark/20 hover:text-brand-dark transition-colors">
                  <X size={24} />
                </button>
              </div>

              <form onSubmit={handleAddItem} className="space-y-4 md:space-y-6">
                <div className="space-y-2">
                  <label className="text-[10px] font-bold uppercase tracking-widest text-brand-dark/40">Item Name</label>
                  <input 
                    required
                    type="text" 
                    value={newItem.name}
                    onChange={e => setNewItem({...newItem, name: e.target.value})}
                    className="w-full bg-brand-cream rounded-xl md:rounded-2xl p-3 md:p-4 font-bold text-brand-dark outline-none focus:ring-2 focus:ring-brand-primary/20 transition-all text-sm md:text-base"
                    placeholder="e.g. Butter Chicken"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-bold uppercase tracking-widest text-brand-dark/40">Description</label>
                  <textarea 
                    required
                    value={newItem.description}
                    onChange={e => setNewItem({...newItem, description: e.target.value})}
                    className="w-full bg-brand-cream rounded-xl md:rounded-2xl p-3 md:p-4 font-bold text-brand-dark outline-none focus:ring-2 focus:ring-brand-primary/20 transition-all h-20 md:h-24 resize-none text-sm md:text-base"
                    placeholder="Describe your dish..."
                  />
                </div>
                <div className="grid grid-cols-2 gap-3 md:gap-4">
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold uppercase tracking-widest text-brand-dark/40">Price (₹)</label>
                    <input 
                      required
                      type="number" 
                      value={newItem.price}
                      onChange={e => setNewItem({...newItem, price: e.target.value})}
                      className="w-full bg-brand-cream rounded-xl md:rounded-2xl p-3 md:p-4 font-bold text-brand-dark outline-none focus:ring-2 focus:ring-brand-primary/20 transition-all text-sm md:text-base"
                      placeholder="0"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold uppercase tracking-widest text-brand-dark/40">Category</label>
                    <select 
                      value={newItem.category}
                      onChange={e => setNewItem({...newItem, category: e.target.value})}
                      className="w-full bg-brand-cream rounded-xl md:rounded-2xl p-3 md:p-4 font-bold text-brand-dark outline-none focus:ring-2 focus:ring-brand-primary/20 transition-all appearance-none text-sm md:text-base"
                    >
                      <option>Main Course</option>
                      <option>Starters</option>
                      <option>Desserts</option>
                      <option>Beverages</option>
                    </select>
                  </div>
                </div>
                
                <button type="submit" className="w-full py-4 md:py-5 bg-brand-primary text-white rounded-full font-bold text-base md:text-lg shadow-xl shadow-brand-primary/20 active:scale-95 transition-transform">
                  Add to Menu
                </button>
              </form>
            </motion.div>
          </div>
        )}
        {showAnalytics && (
          <AnalyticsModal onClose={() => setShowAnalytics(false)} role={user?.role} />
        )}
      </AnimatePresence>
    </div>
  );
}
