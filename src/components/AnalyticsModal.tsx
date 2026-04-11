import React from 'react';
import { motion } from 'framer-motion';
import { X, TrendingUp, Star, BarChart3 } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line } from 'recharts';

const MOCK_ANALYTICS_DATA = [
  { name: 'Mon', earnings: 4000, orders: 24 },
  { name: 'Tue', earnings: 3000, orders: 18 },
  { name: 'Wed', earnings: 2000, orders: 12 },
  { name: 'Thu', earnings: 2780, orders: 20 },
  { name: 'Fri', earnings: 1890, orders: 15 },
  { name: 'Sat', earnings: 2390, orders: 25 },
  { name: 'Sun', earnings: 3490, orders: 30 },
];

interface AnalyticsModalProps {
  onClose: () => void;
  role?: string;
}

export default function AnalyticsModal({ onClose, role }: AnalyticsModalProps) {
  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-6">
      <motion.div 
        initial={{ opacity: 0 }} 
        animate={{ opacity: 1 }} 
        exit={{ opacity: 0 }} 
        onClick={onClose} 
        className="absolute inset-0 bg-brand-dark/80 backdrop-blur-md" 
      />
      <motion.div 
        initial={{ scale: 0.9, opacity: 0, y: 20 }} 
        animate={{ scale: 1, opacity: 1, y: 0 }} 
        exit={{ scale: 0.9, opacity: 0, y: 20 }} 
        className="relative w-full max-w-2xl bg-white rounded-[40px] p-8 shadow-2xl overflow-hidden max-h-[90vh] overflow-y-auto"
      >
        <div className="flex justify-between items-center mb-8">
          <div>
            <h3 className="text-2xl font-black text-brand-dark">Performance <span className="text-brand-primary italic">Analytics</span></h3>
            <p className="text-[10px] font-bold text-brand-dark/40 uppercase tracking-widest mt-1">Weekly insights & earnings</p>
          </div>
          <button onClick={onClose} className="w-10 h-10 bg-brand-dark/5 rounded-full flex items-center justify-center text-brand-dark hover:bg-brand-dark hover:text-white transition-all">
            <X size={20} />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          <div className="bg-brand-primary/5 p-6 rounded-3xl border border-brand-primary/10">
            <p className="text-[10px] font-bold text-brand-primary uppercase tracking-widest mb-1">Total Revenue</p>
            <p className="text-2xl font-black text-brand-dark">₹18,450</p>
            <div className="flex items-center gap-1 text-[10px] font-bold text-green-500 mt-2">
              <TrendingUp size={12} /> +12.5%
            </div>
          </div>
          <div className="bg-blue-50 p-6 rounded-3xl border border-blue-100">
            <p className="text-[10px] font-bold text-blue-500 uppercase tracking-widest mb-1">Orders</p>
            <p className="text-2xl font-black text-brand-dark">156</p>
            <div className="flex items-center gap-1 text-[10px] font-bold text-green-500 mt-2">
              <TrendingUp size={12} /> +8.2%
            </div>
          </div>
          <div className="bg-orange-50 p-6 rounded-3xl border border-orange-100">
            <p className="text-[10px] font-bold text-orange-500 uppercase tracking-widest mb-1">Avg. Rating</p>
            <p className="text-2xl font-black text-brand-dark">4.85</p>
            <div className="flex items-center gap-1 text-[10px] font-bold text-brand-primary mt-2">
              <Star size={12} fill="currentColor" /> Top Rated
            </div>
          </div>
        </div>

        <div className="space-y-8">
          <div className="bg-white rounded-3xl border border-brand-dark/5 p-6">
            <h4 className="text-xs font-black text-brand-dark uppercase tracking-widest mb-6">Earnings Trend</h4>
            <div className="h-64 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={MOCK_ANALYTICS_DATA}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0f0f0" />
                  <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 10, fontWeight: 700, fill: '#999' }} />
                  <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 10, fontWeight: 700, fill: '#999' }} />
                  <Tooltip 
                    contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 10px 25px rgba(0,0,0,0.1)', fontWeight: 800 }}
                    cursor={{ fill: '#f8f8f8' }}
                  />
                  <Bar dataKey="earnings" fill="#FF4D00" radius={[6, 6, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="bg-white rounded-3xl border border-brand-dark/5 p-6">
            <h4 className="text-xs font-black text-brand-dark uppercase tracking-widest mb-6">Order Volume</h4>
            <div className="h-64 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={MOCK_ANALYTICS_DATA}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0f0f0" />
                  <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 10, fontWeight: 700, fill: '#999' }} />
                  <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 10, fontWeight: 700, fill: '#999' }} />
                  <Tooltip 
                    contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 10px 25px rgba(0,0,0,0.1)', fontWeight: 800 }}
                  />
                  <Line type="monotone" dataKey="orders" stroke="#FF4D00" strokeWidth={4} dot={{ r: 6, fill: '#FF4D00', strokeWidth: 2, stroke: '#fff' }} activeDot={{ r: 8 }} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
