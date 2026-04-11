import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, Lock, Eye, EyeOff, ArrowRight, MapPin, UtensilsCrossed, User, ShieldCheck, Settings, X, Truck } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { cn } from '../lib/utils';

type AuthStep = 'auth';
type UserRole = 'customer' | 'restaurant' | 'delivery';

export default function Auth() {
  const [isLogin, setIsLogin] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState('');
  const [name, setName] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState<UserRole>('customer');
  const [gender, setGender] = useState<'male' | 'female'>('male');
  const [isGoogleLoading, setIsGoogleLoading] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  
  const { login } = useApp();
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (email && password) {
      setIsLoading(true);
      setError(null);
      // Simulated login/register
      setTimeout(() => {
        login(email, role, isLogin ? undefined : name, isLogin ? undefined : gender);
        navigate('/');
        setIsLoading(false);
      }, 1000);
    }
  };

  const handleGoogleLogin = () => {
    setIsGoogleLoading(true);
    setTimeout(() => {
      setIsGoogleLoading(false);
      login('google.user@gmail.com', 'customer', 'Google User');
      navigate('/');
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-brand-cream flex flex-col md:flex-row overflow-hidden relative">
      {/* Left Side - Image (Desktop Only) */}
      <div className="hidden md:flex md:w-1/2 relative overflow-hidden">
        <motion.img 
          initial={{ scale: 1.1 }}
          animate={{ scale: 1 }}
          transition={{ duration: 20, repeat: Infinity, repeatType: 'reverse' }}
          src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&q=80&w=1200" 
          alt="Welcome"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-brand-dark/40 backdrop-blur-[2px] flex flex-col justify-center p-20 text-white">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="w-20 h-20 bg-brand-primary rounded-3xl flex items-center justify-center mb-10 shadow-2xl"
          >
            <UtensilsCrossed size={40} />
          </motion.div>
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-8xl font-black leading-[0.85] mb-8 tracking-tighter"
          >
            ZEST
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-2xl text-white/80 max-w-lg italic leading-relaxed"
          >
            Fast, fresh, and flavorful delivery at your doorstep. Join the digital gastronome revolution.
          </motion.p>
        </div>
      </div>

      {/* Right Side - Form */}
      <div className="flex-1 p-8 md:p-24 flex flex-col justify-center relative bg-brand-cream">
        <header className="flex justify-between items-center mb-12 md:hidden">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-brand-primary rounded-2xl flex items-center justify-center text-white shadow-lg">
              <UtensilsCrossed size={28} />
            </div>
            <h1 className="text-3xl font-black text-brand-primary tracking-tighter">ZEST</h1>
          </div>
          <div className="flex items-center gap-2 text-brand-dark/60 text-sm font-bold uppercase tracking-widest">
            <MapPin size={18} className="text-brand-primary" />
            <span>India</span>
          </div>
        </header>

        <div className="max-w-xl mx-auto w-full">
          <AnimatePresence mode="wait">
            <motion.div
              key="auth-step"
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -40 }}
              transition={{ duration: 0.4, ease: "circOut" }}
              className="w-full"
            >
              <div className="mb-12">
                <h2 className="text-5xl md:text-6xl font-black text-brand-dark mb-4 tracking-tight">
                  {isLogin ? "Welcome Back" : "Create Account"}
                </h2>
                <p className="text-brand-dark/60 text-lg md:text-xl">Deliciousness is just a few clicks away.</p>
              </div>

              <div className="bg-brand-dark/5 rounded-full p-1.5 flex mb-10 max-w-sm">
                <button 
                  onClick={() => setIsLogin(true)}
                  className={cn(
                    "flex-1 py-4 rounded-full text-sm font-bold transition-all uppercase tracking-widest",
                    isLogin ? "bg-white text-brand-primary shadow-lg" : "text-brand-dark/60 hover:text-brand-dark"
                  )}
                >
                  Login
                </button>
                <button 
                  onClick={() => setIsLogin(false)}
                  className={cn(
                    "flex-1 py-4 rounded-full text-sm font-bold transition-all uppercase tracking-widest",
                    !isLogin ? "bg-white text-brand-primary shadow-lg" : "text-brand-dark/60 hover:text-brand-dark"
                  )}
                >
                  Register
                </button>
              </div>

              {/* Role Selection */}
              <div className="mb-10">
                <label className="text-[11px] font-bold uppercase tracking-[0.2em] text-brand-dark/40 ml-5 block mb-4">Register As</label>
                <div className="grid grid-cols-3 gap-4">
                  {[
                    { id: 'customer', label: 'Customer', icon: <User size={18} /> },
                    { id: 'restaurant', label: 'Restaurant', icon: <UtensilsCrossed size={18} /> },
                    { id: 'delivery', label: 'Partner', icon: <Truck size={18} /> }
                  ].map((r) => (
                    <button
                      key={r.id}
                      type="button"
                      onClick={() => setRole(r.id as UserRole)}
                      className={cn(
                        "flex flex-col items-center gap-3 p-4 rounded-3xl border-2 transition-all",
                        role === r.id 
                          ? "border-brand-primary bg-brand-primary/5 text-brand-primary" 
                          : "border-brand-dark/5 bg-white text-brand-dark/40 hover:border-brand-dark/10"
                      )}
                    >
                      {r.icon}
                      <span className="text-[10px] font-bold uppercase tracking-widest">{r.label}</span>
                    </button>
                  ))}
                </div>
              </div>

              <form onSubmit={handleSubmit} className="space-y-8">
                {error && (
                  <motion.div 
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="bg-red-50 text-red-600 px-6 py-4 rounded-2xl text-sm font-medium border border-red-100"
                  >
                    {error}
                  </motion.div>
                )}
                {!isLogin && (
                  <>
                    <div className="space-y-3">
                      <label className="text-[11px] font-bold uppercase tracking-[0.2em] text-brand-dark/40 ml-5">Full Name</label>
                      <div className="relative group">
                        <User className="absolute left-6 top-1/2 -translate-y-1/2 text-brand-dark/30 group-focus-within:text-brand-primary transition-colors" size={22} />
                        <input 
                          type="text"
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder="Your Name"
                          className="w-full bg-white border border-brand-dark/5 rounded-[32px] py-5 pl-16 pr-6 text-brand-dark placeholder:text-brand-dark/20 focus:ring-4 focus:ring-brand-primary/10 outline-none transition-all shadow-sm"
                          required={!isLogin}
                        />
                      </div>
                    </div>

                    {role === 'customer' && (
                      <div className="space-y-3">
                        <label className="text-[11px] font-bold uppercase tracking-[0.2em] text-brand-dark/40 ml-5">Gender</label>
                        <div className="flex gap-4">
                          <button
                            type="button"
                            onClick={() => setGender('male')}
                            className={cn(
                              "flex-1 py-4 rounded-2xl border-2 transition-all font-bold text-sm uppercase tracking-widest",
                              gender === 'male' ? "border-brand-primary bg-brand-primary/5 text-brand-primary" : "border-brand-dark/5 bg-white text-brand-dark/40"
                            )}
                          >
                            Male
                          </button>
                          <button
                            type="button"
                            onClick={() => setGender('female')}
                            className={cn(
                              "flex-1 py-4 rounded-2xl border-2 transition-all font-bold text-sm uppercase tracking-widest",
                              gender === 'female' ? "border-brand-primary bg-brand-primary/5 text-brand-primary" : "border-brand-dark/5 bg-white text-brand-dark/40"
                            )}
                          >
                            Female
                          </button>
                        </div>
                      </div>
                    )}
                  </>
                )}

                <div className="space-y-3">
                  <label className="text-[11px] font-bold uppercase tracking-[0.2em] text-brand-dark/40 ml-5">Email Address</label>
                  <div className="relative group">
                    <Mail className="absolute left-6 top-1/2 -translate-y-1/2 text-brand-dark/30 group-focus-within:text-brand-primary transition-colors" size={22} />
                    <input 
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="name@example.com"
                      className="w-full bg-white border border-brand-dark/5 rounded-[32px] py-5 pl-16 pr-6 text-brand-dark placeholder:text-brand-dark/20 focus:ring-4 focus:ring-brand-primary/10 outline-none transition-all shadow-sm"
                      required
                    />
                  </div>
                </div>

                <div className="space-y-3">
                  <div className="flex justify-between items-center px-5">
                    <label className="text-[11px] font-bold uppercase tracking-[0.2em] text-brand-dark/40">Password</label>
                    {isLogin && <button type="button" className="text-[11px] font-bold text-brand-primary uppercase tracking-widest hover:underline">Forgot?</button>}
                  </div>
                  <div className="relative group">
                    <Lock className="absolute left-6 top-1/2 -translate-y-1/2 text-brand-dark/30 group-focus-within:text-brand-primary transition-colors" size={22} />
                    <input 
                      type={showPassword ? "text" : "password"}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="••••••••"
                      className="w-full bg-white border border-brand-dark/5 rounded-[32px] py-5 pl-16 pr-16 text-brand-dark placeholder:text-brand-dark/20 focus:ring-4 focus:ring-brand-primary/10 outline-none transition-all shadow-sm"
                      required
                    />
                    <button 
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-6 top-1/2 -translate-y-1/2 text-brand-dark/30 hover:text-brand-primary transition-colors"
                    >
                      {showPassword ? <EyeOff size={22} /> : <Eye size={22} />}
                    </button>
                  </div>
                </div>

                <button 
                  type="submit"
                  disabled={isLoading}
                  className="w-full py-6 editorial-gradient rounded-full text-white font-bold text-xl shadow-2xl shadow-brand-primary/30 flex items-center justify-center gap-3 group active:scale-95 transition-transform disabled:opacity-50"
                >
                  {isLoading ? (
                    <div className="w-6 h-6 border-3 border-white border-t-transparent rounded-full animate-spin" />
                  ) : (
                    <>
                      {isLogin ? "Login" : "Register"}
                      <ArrowRight size={24} className="group-hover:translate-x-1 transition-transform" />
                    </>
                  )}
                </button>
              </form>

              <div className="mt-12 relative">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t border-brand-dark/10"></div>
                </div>
                <div className="relative flex justify-center text-xs uppercase tracking-[0.3em] font-bold">
                  <span className="bg-brand-cream px-6 text-brand-dark/30">Or Continue With</span>
                </div>
              </div>

              <button 
                onClick={handleGoogleLogin}
                disabled={isGoogleLoading}
                className="mt-10 w-full py-5 bg-white border border-brand-dark/10 rounded-full flex items-center justify-center gap-4 font-bold text-brand-dark shadow-sm hover:shadow-md active:scale-95 transition-all disabled:opacity-50"
              >
                {isGoogleLoading ? (
                  <div className="w-6 h-6 border-3 border-brand-primary border-t-transparent rounded-full animate-spin" />
                ) : (
                  <img src="https://www.google.com/favicon.ico" alt="Google" className="w-6 h-6" />
                )}
                {isGoogleLoading ? "Connecting..." : "Continue with Google"}
              </button>
            </motion.div>
          </AnimatePresence>
        </div>

        <p className="mt-20 text-center text-sm text-brand-dark/40 max-w-sm mx-auto">
          By continuing, you agree to Zest's <span className="text-brand-primary font-bold hover:underline cursor-pointer">Terms of Service</span> and <span className="text-brand-primary font-bold hover:underline cursor-pointer">Privacy Policy</span>.
        </p>
      </div>
    </div>
  );
}
