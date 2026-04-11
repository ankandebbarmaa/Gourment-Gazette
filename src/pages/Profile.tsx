import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { User, LogOut, ShoppingBag, MapPin, CreditCard, ChevronRight, Settings, Bell, Star, Edit2, X, Check, Plus, Trash2, HelpCircle, Gift, Info, Shield, Smartphone, Landmark, Building2, Home as HomeIcon } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { cn } from '../lib/utils';
import { motion, AnimatePresence } from 'framer-motion';

export default function Profile() {
  const { user, logout, orders, updateUser, addresses, removeAddress, addAddress, paymentMethods, removePaymentMethod, addPaymentMethod } = useApp();
  const navigate = useNavigate();
  const [isEditing, setIsEditing] = useState(false);
  const [newName, setNewName] = useState(user?.name || '');
  const [newGender, setNewGender] = useState(user?.gender || 'male');
  const [showAddressModal, setShowAddressModal] = useState(false);
  const [showPaymentModal, setShowPaymentModal] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/auth');
  };

  const handleUpdateProfile = () => {
    updateUser({ name: newName, gender: newGender as any });
    setIsEditing(false);
  };

  const getAvatar = () => {
    if (user?.role === 'restaurant') return "https://api.dicebear.com/7.x/shapes/svg?seed=restaurant";
    if (user?.role === 'delivery') return "https://api.dicebear.com/7.x/shapes/svg?seed=delivery";
    return user?.gender === 'female' 
      ? "https://api.dicebear.com/7.x/avataaars/svg?seed=Felix" 
      : "https://api.dicebear.com/7.x/avataaars/svg?seed=Aneka";
  };

  return (
    <div className="min-h-screen bg-brand-cream pb-32">
      <header className="p-8 bg-brand-dark text-white rounded-b-[60px] shadow-2xl relative overflow-hidden">
        {/* Decorative Background Elements */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-brand-primary/20 rounded-full -mr-48 -mt-48 blur-[100px] animate-pulse"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-brand-accent/10 rounded-full -ml-48 -mb-48 blur-[100px]"></div>
        <div className="absolute top-1/2 left-1/4 w-32 h-32 bg-white/5 rounded-full blur-2xl"></div>
        <div className="absolute top-1/4 right-1/3 w-16 h-16 bg-brand-primary/10 rounded-full blur-xl"></div>
        
        {/* Floating Shapes */}
        <motion.div 
          animate={{ rotate: 360 }} 
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          className="absolute top-10 left-10 opacity-10"
        >
          <Plus size={40} className="text-white" />
        </motion.div>
        <motion.div 
          animate={{ y: [0, 20, 0] }} 
          transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
          className="absolute bottom-20 right-20 opacity-10"
        >
          <Star size={60} className="text-brand-primary" />
        </motion.div>
        <div className="absolute top-0 left-0 w-full h-full opacity-[0.03] pointer-events-none" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)', backgroundSize: '40px 40px' }}></div>
        
        <div className="relative z-10 flex flex-col items-center py-10">
          <motion.div 
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="relative mb-6"
          >
            <div className="w-32 h-32 rounded-[40px] border-4 border-brand-primary p-1 bg-white/10 backdrop-blur-md shadow-2xl">
              <img 
                src={getAvatar()} 
                alt="Profile" 
                className="w-full h-full rounded-[32px] object-cover"
              />
            </div>
            <button className="absolute -bottom-2 -right-2 w-10 h-10 bg-brand-primary rounded-2xl flex items-center justify-center text-white border-4 border-brand-dark shadow-lg active:scale-90 transition-transform">
              <Plus size={20} />
            </button>
          </motion.div>
          
          {isEditing ? (
            <div className="flex flex-col items-center gap-4 w-full max-w-xs">
              <input 
                type="text"
                value={newName}
                onChange={(e) => setNewName(e.target.value)}
                className="w-full bg-white/10 border border-white/20 rounded-2xl px-6 py-3 text-center font-bold text-2xl outline-none focus:ring-4 focus:ring-brand-primary/30"
                autoFocus
              />
              {user?.role === 'customer' && (
                <div className="flex gap-2 w-full">
                  <button 
                    onClick={() => setNewGender('male')}
                    className={cn(
                      "flex-1 py-2 rounded-xl text-[10px] font-bold uppercase tracking-widest border-2 transition-all",
                      newGender === 'male' ? "bg-brand-primary border-brand-primary text-white" : "border-white/20 text-white/60"
                    )}
                  >
                    Male
                  </button>
                  <button 
                    onClick={() => setNewGender('female')}
                    className={cn(
                      "flex-1 py-2 rounded-xl text-[10px] font-bold uppercase tracking-widest border-2 transition-all",
                      newGender === 'female' ? "bg-brand-primary border-brand-primary text-white" : "border-white/20 text-white/60"
                    )}
                  >
                    Female
                  </button>
                </div>
              )}
              <div className="flex gap-2">
                <button onClick={handleUpdateProfile} className="px-6 py-2 bg-green-500 rounded-xl font-bold text-sm">Save</button>
                <button onClick={() => setIsEditing(false)} className="px-6 py-2 bg-white/10 rounded-xl font-bold text-sm">Cancel</button>
              </div>
            </div>
          ) : (
            <div className="text-center">
              <div className="flex items-center justify-center gap-3 mb-1">
                <h2 className="text-4xl font-black tracking-tighter">{user?.name}</h2>
                <button onClick={() => setIsEditing(true)} className="w-8 h-8 bg-white/10 rounded-full flex items-center justify-center text-white/40 hover:text-brand-primary hover:bg-white/20 transition-all">
                  <Edit2 size={14} />
                </button>
              </div>
              <p className="text-brand-primary text-xs font-bold uppercase tracking-[0.3em] mb-2">{user?.role}</p>
              <p className="text-white/40 text-[10px] font-bold uppercase tracking-[0.2em]">{user?.email}</p>
            </div>
          )}
        </div>
      </header>

      <div className="px-6 -mt-12 relative z-20 space-y-8 max-w-3xl mx-auto w-full">
        {/* Stats */}
        <div className="bg-white rounded-[40px] p-8 flex justify-around shadow-2xl shadow-brand-dark/5 border border-brand-dark/5 relative overflow-hidden group">
          <div className="absolute inset-0 bg-gradient-to-br from-brand-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
          <StatItem label="Orders" value={orders.length} color="text-blue-500" />
          <div className="w-px h-12 bg-brand-dark/5 self-center"></div>
          <StatItem label="Points" value="1,240" color="text-orange-500" />
          <div className="w-px h-12 bg-brand-dark/5 self-center"></div>
          <StatItem label="Reviews" value="12" color="text-green-500" />
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-2 gap-4">
          <button className="bg-brand-primary/10 p-6 rounded-[32px] border border-brand-primary/20 flex flex-col items-center gap-3 group active:scale-95 transition-all">
            <div className="w-12 h-12 bg-brand-primary rounded-2xl flex items-center justify-center text-white shadow-lg group-hover:rotate-12 transition-transform">
              <Gift size={24} />
            </div>
            <span className="text-xs font-black text-brand-primary uppercase tracking-widest">Refer & Earn</span>
          </button>
          <button className="bg-brand-accent/20 p-6 rounded-[32px] border border-brand-accent/30 flex flex-col items-center gap-3 group active:scale-95 transition-all">
            <div className="w-12 h-12 bg-brand-accent rounded-2xl flex items-center justify-center text-brand-dark shadow-lg group-hover:-rotate-12 transition-transform">
              <HelpCircle size={24} />
            </div>
            <span className="text-xs font-black text-brand-dark uppercase tracking-widest">Help Center</span>
          </button>
        </div>

        {/* Recent Orders */}
        <section>
          <div className="flex justify-between items-end mb-4">
            <h2 className="text-[10px] font-bold uppercase tracking-widest text-brand-dark/40">Recent Orders</h2>
            <button className="text-[10px] font-bold uppercase tracking-widest text-brand-primary">View All</button>
          </div>
          <div className="space-y-4">
            {orders.length === 0 ? (
              <div className="bg-white rounded-[32px] p-8 text-center border border-brand-dark/5">
                <p className="text-sm text-brand-dark/40 italic">No orders yet. Start exploring!</p>
              </div>
            ) : (
              orders.slice(0, 3).map(order => (
                <div key={order.id} className="bg-white rounded-[32px] p-5 flex items-center justify-between shadow-lg shadow-brand-dark/5 border border-brand-dark/5 group">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-brand-accent/30 rounded-2xl flex items-center justify-center text-brand-primary">
                      <ShoppingBag size={24} />
                    </div>
                    <div>
                      <h4 className="font-bold text-brand-dark text-sm">Order #{order.id}</h4>
                      <p className="text-[10px] text-brand-dark/40 font-medium uppercase tracking-widest">
                        {new Date(order.date).toLocaleDateString()} • ${order.total.toFixed(2)}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] font-bold text-green-600 bg-green-50 px-3 py-1 rounded-full uppercase tracking-widest">
                      {order.status}
                    </span>
                    <ChevronRight size={16} className="text-brand-dark/20 group-hover:text-brand-primary transition-colors" />
                  </div>
                </div>
              ))
            )}
          </div>
        </section>

        {/* Addresses */}
        <section>
          <div className="flex justify-between items-end mb-4">
            <h2 className="text-[10px] font-bold uppercase tracking-widest text-brand-dark/40">Saved Addresses</h2>
            <button onClick={() => setShowAddressModal(true)} className="text-[10px] font-bold uppercase tracking-widest text-brand-primary flex items-center gap-1">
              <Plus size={12} /> Add New
            </button>
          </div>
          <div className="space-y-3">
            {addresses.map(addr => (
              <div key={addr.id} className="bg-white rounded-2xl p-4 flex items-center justify-between border border-brand-dark/5 shadow-sm">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 bg-brand-accent/20 rounded-xl flex items-center justify-center text-brand-primary">
                    <MapPin size={20} />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-brand-dark">{addr.label}</h4>
                    <p className="text-[10px] text-brand-dark/40 font-medium truncate max-w-[180px]">{addr.address}</p>
                  </div>
                </div>
                <button onClick={() => removeAddress(addr.id)} className="text-red-500/40 hover:text-red-500 transition-colors">
                  <Trash2 size={16} />
                </button>
              </div>
            ))}
          </div>
        </section>

        {/* Payments */}
        <section>
          <div className="flex justify-between items-end mb-4">
            <h2 className="text-[10px] font-bold uppercase tracking-widest text-brand-dark/40">Payment Methods</h2>
            <button onClick={() => setShowPaymentModal(true)} className="text-[10px] font-bold uppercase tracking-widest text-brand-primary flex items-center gap-1">
              <Plus size={12} /> Add New
            </button>
          </div>
          <div className="space-y-3">
            {paymentMethods.map(pm => (
              <div key={pm.id} className="bg-white rounded-2xl p-4 flex items-center justify-between border border-brand-dark/5 shadow-sm">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 bg-brand-dark/5 rounded-xl flex items-center justify-center text-brand-dark">
                    {pm.type === 'card' ? <CreditCard size={20} /> : <img src="https://www.apple.com/favicon.ico" className="w-5 h-5" alt="Apple" />}
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-brand-dark">{pm.type === 'card' ? `•••• ${pm.last4}` : 'Apple Pay'}</h4>
                    <p className="text-[10px] text-brand-dark/40 font-medium uppercase tracking-widest">{pm.expiry || 'Connected'}</p>
                  </div>
                </div>
                <button onClick={() => removePaymentMethod(pm.id)} className="text-red-500/40 hover:text-red-500 transition-colors">
                  <Trash2 size={16} />
                </button>
              </div>
            ))}
          </div>
        </section>

        {/* Menu Options */}
        <section className="space-y-3">
          <h2 className="text-[10px] font-bold uppercase tracking-widest text-brand-dark/40 mb-4">Account Settings</h2>
          <MenuOption icon={<Bell size={20} />} label="Notifications" color="text-blue-500" />
          <MenuOption icon={<Settings size={20} />} label="Preferences" color="text-purple-500" />
          <MenuOption icon={<Shield size={20} />} label="Security & Privacy" color="text-green-500" />
          <MenuOption icon={<Info size={20} />} label="About Zest" color="text-orange-500" />
          <button 
            onClick={handleLogout}
            className="w-full bg-red-50 text-red-600 rounded-2xl p-4 flex items-center gap-4 font-bold text-sm active:scale-95 transition-transform border border-red-100"
          >
            <LogOut size={20} />
            Logout
          </button>
        </section>
      </div>

      {/* Modals */}
      <AnimatePresence>
        {showAddressModal && (
          <SimpleModal title="Add Address" onClose={() => setShowAddressModal(false)}>
            <AddressForm onAdd={(data) => { addAddress(data); setShowAddressModal(false); }} />
          </SimpleModal>
        )}
        {showPaymentModal && (
          <SimpleModal title="Add Payment" onClose={() => setShowPaymentModal(false)}>
            <PaymentForm onAdd={(data) => { addPaymentMethod(data); setShowPaymentModal(false); }} />
          </SimpleModal>
        )}
      </AnimatePresence>
    </div>
  );
}

const StatItem = ({ label, value, color }: any) => (
  <div className="text-center">
    <p className={cn("text-xl font-black", color || "text-brand-dark")}>{value}</p>
    <p className="text-[10px] font-bold uppercase tracking-widest text-brand-dark/40">{label}</p>
  </div>
);

const MenuOption = ({ icon, label, color }: any) => (
  <button className="w-full bg-white rounded-2xl p-4 flex items-center justify-between shadow-sm border border-brand-dark/5 active:scale-[0.98] transition-transform group">
    <div className="flex items-center gap-4">
      <div className={cn(color || "text-brand-primary")}>{icon}</div>
      <span className="text-sm font-bold text-brand-dark">{label}</span>
    </div>
    <ChevronRight size={18} className="text-brand-dark/20 group-hover:text-brand-primary transition-colors" />
  </button>
);

const SimpleModal = ({ title, children, onClose }: any) => (
  <div className="fixed inset-0 z-[100] flex items-end justify-center">
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose} className="absolute inset-0 bg-black/60 backdrop-blur-sm" />
    <motion.div initial={{ y: '100%' }} animate={{ y: 0 }} exit={{ y: '100%' }} className="relative w-full max-w-md bg-brand-cream rounded-t-[40px] p-8 shadow-2xl">
      <div className="flex justify-between items-center mb-6">
        <h3 className="text-xl font-bold text-brand-dark">{title}</h3>
        <button onClick={onClose} className="p-2 bg-brand-dark/5 rounded-full"><X size={20} /></button>
      </div>
      {children}
    </motion.div>
  </div>
);

const AddressForm = ({ onAdd }: any) => {
  const [formData, setFormData] = useState({
    label: '',
    floor: '',
    building: '',
    road: '',
    state: '',
    landmark: ''
  });

  const handleSubmit = () => {
    const fullAddress = `${formData.floor ? formData.floor + ', ' : ''}${formData.building}, ${formData.road}, ${formData.landmark ? 'Near ' + formData.landmark + ', ' : ''}${formData.state}`;
    onAdd({ 
      label: formData.label, 
      address: fullAddress,
      ...formData,
      isDefault: false 
    });
  };

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-2 gap-3">
        <div className="space-y-1">
          <label className="text-[10px] font-bold uppercase tracking-widest text-brand-dark/40 ml-2">Label</label>
          <input value={formData.label} onChange={e => setFormData({...formData, label: e.target.value})} placeholder="Home / Work" className="w-full p-4 bg-white rounded-2xl border border-brand-dark/5 outline-none text-sm font-bold" />
        </div>
        <div className="space-y-1">
          <label className="text-[10px] font-bold uppercase tracking-widest text-brand-dark/40 ml-2">Floor / Apt</label>
          <input value={formData.floor} onChange={e => setFormData({...formData, floor: e.target.value})} placeholder="4th Floor" className="w-full p-4 bg-white rounded-2xl border border-brand-dark/5 outline-none text-sm font-bold" />
        </div>
      </div>
      <div className="space-y-1">
        <label className="text-[10px] font-bold uppercase tracking-widest text-brand-dark/40 ml-2">Building Name</label>
        <input value={formData.building} onChange={e => setFormData({...formData, building: e.target.value})} placeholder="Gourmet Heights" className="w-full p-4 bg-white rounded-2xl border border-brand-dark/5 outline-none text-sm font-bold" />
      </div>
      <div className="space-y-1">
        <label className="text-[10px] font-bold uppercase tracking-widest text-brand-dark/40 ml-2">Road / Area</label>
        <input value={formData.road} onChange={e => setFormData({...formData, road: e.target.value})} placeholder="Main Street, Sector 5" className="w-full p-4 bg-white rounded-2xl border border-brand-dark/5 outline-none text-sm font-bold" />
      </div>
      <div className="grid grid-cols-2 gap-3">
        <div className="space-y-1">
          <label className="text-[10px] font-bold uppercase tracking-widest text-brand-dark/40 ml-2">Landmark</label>
          <input value={formData.landmark} onChange={e => setFormData({...formData, landmark: e.target.value})} placeholder="Near Park" className="w-full p-4 bg-white rounded-2xl border border-brand-dark/5 outline-none text-sm font-bold" />
        </div>
        <div className="space-y-1">
          <label className="text-[10px] font-bold uppercase tracking-widest text-brand-dark/40 ml-2">State</label>
          <input value={formData.state} onChange={e => setFormData({...formData, state: e.target.value})} placeholder="Maharashtra" className="w-full p-4 bg-white rounded-2xl border border-brand-dark/5 outline-none text-sm font-bold" />
        </div>
      </div>
      <button onClick={handleSubmit} className="w-full py-4 bg-brand-primary text-white font-bold rounded-2xl shadow-lg shadow-brand-primary/20 active:scale-95 transition-transform">Save Address</button>
    </div>
  );
};

const PaymentForm = ({ onAdd }: any) => {
  const [type, setType] = useState<'card' | 'upi' | 'app'>('card');
  const [details, setDetails] = useState({ last4: '', upiId: '', appName: 'Paytm' });

  return (
    <div className="space-y-6">
      <div className="flex gap-2">
        {[
          { id: 'card', icon: <CreditCard size={18} />, label: 'Card' },
          { id: 'upi', icon: <Landmark size={18} />, label: 'UPI' },
          { id: 'app', icon: <Smartphone size={18} />, label: 'App' }
        ].map(t => (
          <button 
            key={t.id}
            onClick={() => setType(t.id as any)}
            className={cn(
              "flex-1 py-3 rounded-xl flex flex-col items-center gap-1 border-2 transition-all",
              type === t.id ? "bg-brand-primary border-brand-primary text-white shadow-lg" : "bg-white border-brand-dark/5 text-brand-dark/40"
            )}
          >
            {t.icon}
            <span className="text-[8px] font-black uppercase tracking-widest">{t.label}</span>
          </button>
        ))}
      </div>

      {type === 'card' && (
        <div className="space-y-4">
          <input value={details.last4} onChange={e => setDetails({...details, last4: e.target.value})} placeholder="Last 4 Digits" maxLength={4} className="w-full p-4 bg-white rounded-2xl border border-brand-dark/5 outline-none text-sm font-bold" />
          <div className="grid grid-cols-2 gap-3">
            <input placeholder="MM/YY" className="w-full p-4 bg-white rounded-2xl border border-brand-dark/5 outline-none text-sm font-bold" />
            <input placeholder="CVV" className="w-full p-4 bg-white rounded-2xl border border-brand-dark/5 outline-none text-sm font-bold" />
          </div>
        </div>
      )}

      {type === 'upi' && (
        <input value={details.upiId} onChange={e => setDetails({...details, upiId: e.target.value})} placeholder="yourname@upi" className="w-full p-4 bg-white rounded-2xl border border-brand-dark/5 outline-none text-sm font-bold" />
      )}

      {type === 'app' && (
        <select value={details.appName} onChange={e => setDetails({...details, appName: e.target.value})} className="w-full p-4 bg-white rounded-2xl border border-brand-dark/5 outline-none text-sm font-bold appearance-none">
          <option>Paytm</option>
          <option>Google Pay</option>
          <option>PhonePe</option>
          <option>Amazon Pay</option>
        </select>
      )}

      <button 
        onClick={() => onAdd({ 
          type, 
          ...details, 
          expiry: type === 'card' ? '12/28' : undefined,
          isDefault: false 
        })} 
        className="w-full py-4 bg-brand-primary text-white font-bold rounded-2xl shadow-lg shadow-brand-primary/20 active:scale-95 transition-transform"
      >
        Add Payment Method
      </button>
    </div>
  );
};
