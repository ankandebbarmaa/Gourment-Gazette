import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronRight, UtensilsCrossed, Truck, MapPin, CreditCard, Star, ShieldCheck, Heart, ShoppingBag, Sparkles, Pizza, Coffee, Soup } from 'lucide-react';
import { cn } from '../lib/utils';

const slides = [
  {
    title: "ZEST",
    subtitle: "Lightning Fast",
    description: "Your favorite meals from local gems, delivered with lightning speed and care. Experience the joy of fresh food.",
    image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&q=80&w=1200",
    icon: <Truck className="text-brand-primary" size={48} />,
    animation: (
      <div className="relative w-full h-64 flex items-center justify-center overflow-hidden bg-brand-primary/5 rounded-[40px]">
        <motion.div
          animate={{ 
            x: [-200, 200],
            y: [0, -10, 0, 10, 0]
          }}
          transition={{ 
            x: { duration: 4, repeat: Infinity, ease: "linear" },
            y: { duration: 1, repeat: Infinity, ease: "easeInOut" }
          }}
          className="absolute text-brand-primary flex flex-col items-center"
        >
          <div className="relative">
            <Truck size={80} />
            <motion.div 
              animate={{ opacity: [0, 1, 0], x: [-20, -40] }}
              transition={{ duration: 0.5, repeat: Infinity }}
              className="absolute -left-8 top-1/2 w-6 h-1 bg-brand-primary/30 rounded-full"
            />
            <motion.div 
              animate={{ opacity: [0, 1, 0], x: [-15, -35] }}
              transition={{ duration: 0.5, delay: 0.2, repeat: Infinity }}
              className="absolute -left-6 top-1/3 w-4 h-1 bg-brand-primary/30 rounded-full"
            />
          </div>
        </motion.div>
        <div className="absolute bottom-10 flex gap-4">
          {[1, 2, 3].map(i => (
            <motion.div
              key={i}
              animate={{ scale: [1, 1.2, 1], opacity: [0.2, 0.5, 0.2] }}
              transition={{ duration: 1, delay: i * 0.2, repeat: Infinity }}
              className="w-3 h-3 bg-brand-primary rounded-full"
            />
          ))}
        </div>
      </div>
    )
  },
  {
    title: "Gourmet",
    subtitle: "Chef's Choice",
    description: "We partner with top-rated chefs and hidden local gems to bring you an exceptional menu every time.",
    image: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&q=80&w=1200",
    icon: <UtensilsCrossed className="text-brand-primary" size={48} />,
    animation: (
      <div className="relative w-full h-64 flex items-center justify-center bg-brand-primary/5 rounded-[40px]">
        <div className="relative flex gap-8">
          {[
            { icon: <Pizza className="text-brand-primary" size={40} />, delay: 0 },
            { icon: <Soup className="text-brand-primary" size={60} />, delay: 0.2 },
            { icon: <Coffee className="text-brand-primary" size={40} />, delay: 0.4 }
          ].map((item, i) => (
            <motion.div
              key={i}
              animate={{ 
                y: [0, -20, 0],
                rotate: [0, 10, -10, 0]
              }}
              transition={{ 
                duration: 3, 
                delay: item.delay, 
                repeat: Infinity, 
                ease: "easeInOut" 
              }}
              className="bg-white p-4 rounded-3xl shadow-xl"
            >
              {item.icon}
            </motion.div>
          ))}
        </div>
        <motion.div 
          animate={{ scale: [1, 1.5, 1], opacity: [0, 0.5, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="absolute inset-0 flex items-center justify-center"
        >
          <Sparkles size={120} className="text-brand-primary/10" />
        </motion.div>
      </div>
    )
  },
  {
    title: "Track It",
    subtitle: "Real-time Live",
    description: "Watch your order journey from the kitchen to your doorstep with our pinpoint GPS tracking system.",
    image: "https://images.unsplash.com/photo-1526367790999-0150786486a9?auto=format&fit=crop&q=80&w=1200",
    icon: <MapPin className="text-brand-primary" size={48} />,
    animation: (
      <div className="relative w-full h-64 flex items-center justify-center bg-brand-primary/5 rounded-[40px]">
        <div className="relative w-48 h-48 border-4 border-dashed border-brand-primary/20 rounded-full flex items-center justify-center">
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
            className="absolute inset-0"
          >
            <motion.div 
              className="absolute top-0 left-1/2 -translate-x-1/2 w-4 h-4 bg-brand-primary rounded-full shadow-lg shadow-brand-primary/50"
            />
          </motion.div>
          <motion.div
            animate={{ y: [0, -15, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="text-brand-primary z-10 flex flex-col items-center"
          >
            <MapPin size={64} fill="currentColor" />
            <div className="w-8 h-2 bg-brand-dark/10 rounded-full blur-sm mt-2" />
          </motion.div>
        </div>
      </div>
    )
  },
  {
    title: "Secure",
    subtitle: "Safe Payments",
    description: "Checkout in seconds with UPI, saved cards, or digital wallets. Your security is our top priority.",
    image: "https://images.unsplash.com/photo-1556742049-02e1f740c0ea?auto=format&fit=crop&q=80&w=1200",
    icon: <CreditCard className="text-brand-primary" size={48} />,
    animation: (
      <div className="relative w-full h-64 flex items-center justify-center bg-brand-primary/5 rounded-[40px]">
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="relative"
        >
          <div className="bg-white p-8 rounded-[40px] shadow-2xl flex flex-col items-center gap-4 border border-brand-dark/5">
            <motion.div
              animate={{ rotateY: [0, 180, 360] }}
              transition={{ duration: 4, repeat: Infinity }}
              className="w-16 h-16 bg-brand-primary rounded-2xl flex items-center justify-center text-white"
            >
              <CreditCard size={32} />
            </motion.div>
            <div className="flex gap-2">
              {[1, 2, 3, 4].map(i => (
                <motion.div 
                  key={i}
                  animate={{ opacity: [0.3, 1, 0.3] }}
                  transition={{ duration: 1, delay: i * 0.1, repeat: Infinity }}
                  className="w-8 h-1 bg-brand-primary/20 rounded-full"
                />
              ))}
            </div>
            <motion.div
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="flex items-center gap-2 text-green-500 font-bold text-sm"
            >
              <ShieldCheck size={20} />
              SECURED
            </motion.div>
          </div>
        </motion.div>
      </div>
    )
  },
  {
    title: "Join Us",
    subtitle: "Ready to Eat?",
    description: "Join thousands of food lovers and start your flavor journey with ZEST today. Your table is waiting.",
    image: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&q=80&w=1200",
    icon: <Heart className="text-brand-primary" size={48} />,
    animation: (
      <div className="relative w-full h-64 flex items-center justify-center bg-brand-primary/5 rounded-[40px]">
        <div className="flex -space-x-4">
          {[
            "https://api.dicebear.com/7.x/avataaars/svg?seed=Felix",
            "https://api.dicebear.com/7.x/avataaars/svg?seed=Aneka",
            "https://api.dicebear.com/7.x/avataaars/svg?seed=Max",
            "https://api.dicebear.com/7.x/avataaars/svg?seed=Luna"
          ].map((url, i) => (
            <motion.div
              key={i}
              initial={{ x: -20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: i * 0.1 }}
              className="w-16 h-16 rounded-full border-4 border-white shadow-xl overflow-hidden bg-white"
            >
              <img src={url} alt="User" className="w-full h-full object-cover" />
            </motion.div>
          ))}
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.5, type: "spring" }}
            className="w-16 h-16 rounded-full bg-brand-primary border-4 border-white shadow-xl flex items-center justify-center text-white font-bold"
          >
            +10k
          </motion.div>
        </div>
        <motion.div
          animate={{ scale: [1, 1.2, 1] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className="absolute top-10 right-10 text-brand-primary"
        >
          <Heart size={32} fill="currentColor" />
        </motion.div>
      </div>
    )
  }
];

export default function Onboarding() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const navigate = useNavigate();

  const handleNext = () => {
    if (currentSlide < slides.length - 1) {
      setCurrentSlide(prev => prev + 1);
    } else {
      localStorage.setItem('onboarding_complete', 'true');
      navigate('/auth');
    }
  };

  return (
    <div className="min-h-screen bg-brand-cream overflow-hidden relative flex flex-col md:flex-row">
      <AnimatePresence mode="wait">
        <motion.div
          key={currentSlide}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5 }}
          className="w-full flex flex-col md:flex-row h-screen"
        >
          {/* Image Section */}
          <div className="relative h-[45%] md:h-full md:w-1/2 overflow-hidden">
            <motion.img 
              initial={{ scale: 1.2, filter: 'blur(10px)' }}
              animate={{ scale: 1, filter: 'blur(0px)' }}
              transition={{ duration: 1.5 }}
              src={slides[currentSlide].image} 
              alt={slides[currentSlide].title} 
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-transparent to-brand-cream md:bg-gradient-to-r md:from-transparent md:to-brand-cream" />
            
            <div className="absolute top-8 left-8 md:top-12 md:left-12">
              <motion.div 
                initial={{ x: -20, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                className="bg-white/90 backdrop-blur-md p-4 rounded-3xl shadow-2xl flex items-center gap-3"
              >
                <UtensilsCrossed className="text-brand-primary" size={32} />
                <span className="text-2xl font-black text-brand-primary tracking-tighter hidden md:block">ZEST</span>
              </motion.div>
            </div>
          </div>

          {/* Content Section */}
          <div className="flex-1 px-8 pb-12 md:p-16 flex flex-col justify-between md:justify-center relative z-10 md:bg-brand-cream">
            <div className="space-y-8 md:max-w-xl md:mx-auto w-full">
              <div className="flex justify-center md:justify-start mb-4">
                <motion.div
                  key={`anim-${currentSlide}`}
                  initial={{ scale: 0.8, opacity: 0, y: 20 }}
                  animate={{ scale: 1, opacity: 1, y: 0 }}
                  transition={{ type: "spring", damping: 15 }}
                  className="w-full"
                >
                  {slides[currentSlide].animation}
                </motion.div>
              </div>
              
              <div className="text-center md:text-left">
                <motion.h2 
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="text-[12px] md:text-sm font-bold uppercase tracking-[0.4em] text-brand-primary mb-3"
                >
                  {slides[currentSlide].subtitle}
                </motion.h2>
                <motion.h1 
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 }}
                  className="text-6xl md:text-8xl font-black text-brand-dark leading-[0.85] mb-8"
                >
                  {slides[currentSlide].title}
                </motion.h1>
                <motion.p 
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 }}
                  className="text-brand-dark/60 text-lg md:text-xl leading-relaxed max-w-[400px] mx-auto md:mx-0 italic"
                >
                  {slides[currentSlide].description}
                </motion.p>
              </div>

              <div className="space-y-10">
                <div className="flex justify-center md:justify-start gap-3">
                  {slides.map((_, i) => (
                    <motion.div 
                      key={i} 
                      animate={{ 
                        width: currentSlide === i ? 48 : 12,
                        backgroundColor: currentSlide === i ? "var(--brand-primary)" : "rgba(0,0,0,0.1)"
                      }}
                      className="h-2 rounded-full transition-all duration-500"
                    />
                  ))}
                </div>

                <div className="flex flex-col sm:flex-row gap-4">
                  <button 
                    onClick={handleNext}
                    className="flex-1 md:flex-none md:px-12 py-5 bg-brand-dark text-white rounded-full font-bold text-xl shadow-2xl flex items-center justify-center gap-4 group active:scale-95 transition-transform"
                  >
                    {currentSlide === slides.length - 1 ? "Get Started" : "Continue"}
                    <ChevronRight size={24} className="group-hover:translate-x-1 transition-transform" />
                  </button>
                  
                  {currentSlide < slides.length - 1 && (
                    <button 
                      onClick={() => {
                        localStorage.setItem('onboarding_complete', 'true');
                        navigate('/auth');
                      }}
                      className="py-5 px-8 text-brand-dark/40 font-bold text-sm uppercase tracking-widest hover:text-brand-primary transition-colors"
                    >
                      Skip
                    </button>
                  )}
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
