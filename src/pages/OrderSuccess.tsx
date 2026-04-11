import React from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, ArrowRight, ShoppingBag, Sparkles, Pizza, Coffee, Soup, MapPin, Phone, User } from 'lucide-react';
import { motion } from 'framer-motion';
import { useApp } from '../context/AppContext';

export default function OrderSuccess() {
  const { orders } = useApp();
  const latestOrder = orders[0];
  const restaurantName = latestOrder?.items[0]?.restaurantName || 'Restaurant';

  return (
    <div className="min-h-screen bg-brand-cream flex flex-col items-center justify-center p-6 text-center overflow-hidden relative pb-32">
      {/* Background Decorations */}
      <div className="absolute inset-0 pointer-events-none">
        {[Pizza, Coffee, Soup, Sparkles].map((Icon, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 100 }}
            animate={{ 
              opacity: [0, 0.2, 0],
              y: [-100, -500],
              x: Math.sin(i) * 100,
              rotate: 360
            }}
            transition={{ 
              duration: 5 + i, 
              repeat: Infinity, 
              delay: i * 1.5,
              ease: "linear"
            }}
            className="absolute bottom-0 text-brand-primary"
            style={{ left: `${20 + i * 20}%` }}
          >
            <Icon size={40} />
          </motion.div>
        ))}
      </div>

      <motion.div 
        initial={{ scale: 0, rotate: -180 }}
        animate={{ scale: 1, rotate: 0 }}
        transition={{ type: 'spring', damping: 12, stiffness: 200 }}
        className="w-32 h-32 bg-green-100 rounded-full flex items-center justify-center text-green-600 mb-8 shadow-xl shadow-green-500/10 relative z-10"
      >
        <CheckCircle2 size={64} />
        <motion.div
          animate={{ scale: [1, 1.5, 1], opacity: [0.5, 0, 0.5] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="absolute inset-0 bg-green-500 rounded-full -z-10"
        />
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="relative z-10"
      >
        <h1 className="text-4xl font-black text-brand-dark mb-4">Order <span className="text-brand-primary italic">Placed!</span></h1>
        <p className="text-brand-dark/60 mb-8 max-w-xs mx-auto leading-relaxed font-medium">
          Your gourmet selection is being prepared with care.
        </p>
      </motion.div>

      {/* Restaurant & Rider Info */}
      <motion.div 
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.4 }}
        className="w-full max-w-sm bg-white rounded-[40px] p-6 shadow-2xl border border-brand-dark/5 mb-12 relative z-10 space-y-6"
      >
        <div className="flex items-center gap-4 text-left">
          <div className="w-14 h-14 bg-brand-primary/10 rounded-2xl flex items-center justify-center text-brand-primary">
            <ShoppingBag size={28} />
          </div>
          <div>
            <p className="text-[10px] font-bold uppercase tracking-widest text-brand-dark/40">Preparing at</p>
            <h3 className="text-lg font-black text-brand-dark">{restaurantName}</h3>
          </div>
        </div>

        <div className="h-px bg-brand-dark/5 w-full"></div>

        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4 text-left">
            <div className="w-14 h-14 bg-brand-accent/20 rounded-2xl flex items-center justify-center text-brand-dark overflow-hidden">
              <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Rider" alt="Rider" className="w-full h-full object-cover" />
            </div>
            <div>
              <p className="text-[10px] font-bold uppercase tracking-widest text-brand-dark/40">Your Rider</p>
              <h3 className="text-lg font-black text-brand-dark">Rahul Sharma</h3>
              <div className="flex items-center gap-1 text-[10px] font-bold text-green-500 uppercase tracking-widest">
                <div className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse"></div>
                On the way
              </div>
            </div>
          </div>
          <div className="flex gap-2">
            <button className="w-10 h-10 bg-brand-dark text-white rounded-xl flex items-center justify-center shadow-lg active:scale-90 transition-transform">
              <Phone size={18} />
            </button>
          </div>
        </div>
      </motion.div>

      <div className="w-full space-y-4 max-w-xs relative z-10">
        <Link 
          to="/profile"
          className="w-full py-5 editorial-gradient rounded-full text-white font-bold text-lg shadow-lg shadow-brand-primary/30 flex items-center justify-center gap-2 group active:scale-95 transition-transform"
        >
          Track Order
          <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
        </Link>
        <Link 
          to="/"
          className="w-full py-5 bg-white border border-brand-dark/10 rounded-full text-brand-dark font-bold text-lg flex items-center justify-center gap-2 active:scale-95 transition-transform"
        >
          Back to Home
        </Link>
      </div>
    </div>
  );
}
