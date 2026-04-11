import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Truck, MapPin, TrendingUp, Settings, LogOut, Navigation, Package, CheckCircle, Power, User, BarChart3 } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { useNavigate } from 'react-router-dom';
import { cn } from '../lib/utils';
import AnalyticsModal from '../components/AnalyticsModal';

export default function DeliveryDashboard() {
  const { user, logout, isOnline, toggleOnline, stats } = useApp();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<'home' | 'profile'>('home');
  const [showAnalytics, setShowAnalytics] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/auth');
  };

  return (
    <div className="min-h-screen bg-brand-cream flex flex-col md:flex-row">
      {/* Sidebar - Desktop Only */}
      <aside className="hidden md:flex w-64 bg-brand-dark text-white p-6 flex-col sticky top-0 h-screen">
        <div className="flex items-center gap-3 mb-12">
          <div className="w-10 h-10 bg-brand-primary rounded-xl flex items-center justify-center">
            <Truck size={24} />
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
            <Navigation size={20} />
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
              <Truck size={20} />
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
                <h2 className="text-3xl md:text-4xl font-black text-brand-dark mb-2">Delivery Partner</h2>
                <p className="text-brand-dark/40 font-medium">Ready for your next delivery, {user?.name || 'Partner'}?</p>
              </div>
              <div className="flex items-center gap-4 w-full md:w-auto">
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
              </div>
            </header>

            {/* Stats */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 md:gap-8 mb-12">
              {[
                { label: 'Deliveries Done', value: stats.deliveries, icon: <Package className="text-blue-500" /> },
                { label: 'Today\'s Earnings', value: `₹${stats.earnings}`, icon: <TrendingUp className="text-green-500" /> },
                { label: 'Rating', value: '4.9 ★', icon: <CheckCircle className="text-orange-500" /> },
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

            {/* Available Deliveries */}
            <div className="bg-white rounded-[32px] md:rounded-[40px] shadow-sm border border-brand-dark/5 p-6 md:p-10">
              <div className="flex justify-between items-center mb-6 md:mb-8">
                <h3 className="text-xl md:text-2xl font-black text-brand-dark">Available Deliveries</h3>
                <span className="text-brand-primary font-bold text-[10px] md:text-sm uppercase tracking-widest">2 Nearby</span>
              </div>
              <div className="space-y-4 md:space-y-6">
                {[
                  { id: '#DEL-102', restaurant: 'Pizza Palace', distance: '1.2 km', payout: '₹45', address: '45 Sector 12, Noida' },
                  { id: '#DEL-103', restaurant: 'Burger King', distance: '2.5 km', payout: '₹65', address: '12-A Mall Road, Delhi' },
                ].map((delivery) => (
                  <div key={delivery.id} className="flex flex-col sm:flex-row items-start sm:items-center justify-between p-4 md:p-8 bg-brand-cream/50 rounded-2xl md:rounded-[32px] border border-brand-dark/5 gap-6">
                    <div className="flex items-center gap-4 md:gap-8">
                      <div className="w-12 h-12 md:w-16 md:h-16 bg-brand-primary/10 rounded-2xl md:rounded-3xl flex items-center justify-center text-brand-primary shrink-0">
                        <MapPin size={24} md:size={32} />
                      </div>
                      <div>
                        <div className="flex items-center gap-2 md:gap-3 mb-1">
                          <h4 className="font-black text-brand-dark text-sm md:text-lg">{delivery.restaurant}</h4>
                          <span className="text-[8px] md:text-xs font-bold text-brand-primary bg-brand-primary/10 px-2 py-0.5 rounded-full">{delivery.distance}</span>
                        </div>
                        <p className="text-xs md:text-brand-dark/60 font-medium line-clamp-1">{delivery.address}</p>
                      </div>
                    </div>
                    <div className="w-full sm:w-auto flex items-center justify-between sm:justify-end gap-6 md:gap-12 pt-4 sm:pt-0 border-t sm:border-t-0 border-brand-dark/5">
                      <div>
                        <p className="text-[8px] md:text-xs font-bold text-brand-dark/40 uppercase tracking-widest mb-1">Payout</p>
                        <p className="text-xl md:text-2xl font-black text-brand-dark">{delivery.payout}</p>
                      </div>
                      <button className="px-6 md:px-8 py-3 md:py-4 bg-brand-dark text-white rounded-full font-bold text-xs md:text-sm uppercase tracking-widest hover:bg-brand-primary transition-all active:scale-95">
                        Accept
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </>
        ) : (
          <div className="max-w-2xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-black text-brand-dark mb-8 md:mb-12">Partner Profile</h2>
            <div className="bg-white rounded-[32px] md:rounded-[40px] p-6 md:p-10 shadow-sm border border-brand-dark/5 space-y-8">
              <div className="flex flex-col md:flex-row items-center md:items-start gap-6 md:gap-8 text-center md:text-left">
                <div className="w-24 h-24 md:w-32 md:h-32 rounded-full overflow-hidden border-4 border-brand-primary/20 bg-white p-2 shrink-0">
                  <img src="https://api.dicebear.com/7.x/shapes/svg?seed=delivery" alt="Avatar" className="w-full h-full object-cover" />
                </div>
                <div>
                  <h3 className="text-xl md:text-2xl font-black text-brand-dark">{user?.name}</h3>
                  <p className="text-brand-dark/40 font-medium text-sm">{user?.email}</p>
                  <span className="inline-block mt-2 px-4 py-1 bg-brand-primary text-white text-[10px] font-bold uppercase tracking-widest rounded-full">Delivery Partner</span>
                </div>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
                <div className="space-y-2">
                  <label className="text-[10px] font-bold uppercase tracking-widest text-brand-dark/40">Vehicle Type</label>
                  <div className="p-4 bg-brand-cream rounded-2xl font-bold text-brand-dark text-sm">Electric Scooter</div>
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-bold uppercase tracking-widest text-brand-dark/40">License Number</label>
                  <div className="p-4 bg-brand-cream rounded-2xl font-bold text-brand-dark text-sm">DL-12-2023-00456</div>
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
      <AnimatePresence>
        {showAnalytics && (
          <AnalyticsModal onClose={() => setShowAnalytics(false)} role={user?.role} />
        )}
      </AnimatePresence>
    </div>
  );
}
