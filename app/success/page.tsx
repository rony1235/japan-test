'use client';

import { useCart } from '@/context/CartContext';
import { useEffect } from 'react';
import Link from 'next/link';
import { CheckCircle2, ChevronRight, Share2, Package } from 'lucide-react';
import { motion } from 'framer-motion';

export default function SuccessPage() {
  const { clearCart } = useCart();

  useEffect(() => {
    clearCart();
  }, []);

  return (
    <div className="max-w-3xl mx-auto px-8 py-32 flex flex-col items-center justify-center relative overflow-hidden bg-white">
      {/* Soft Glow */}
      <div className="absolute inset-0 bg-red-600/5 blur-[150px] -z-10 rounded-full" />
      
      <motion.div
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: 'spring', stiffness: 260, damping: 20 }}
      >
        <CheckCircle2 className="w-24 h-24 text-red-600 relative z-10" />
      </motion.div>

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="text-center space-y-8 mt-10"
      >
        <div className="space-y-4">
           <span className="text-[10px] font-black uppercase tracking-widest text-red-600 bg-red-600/10 px-4 py-1 rounded-full border border-red-600/20">PAYMENT CONFIRMED</span>
           <h1 className="text-6xl font-black italic uppercase tracking-tighter text-black leading-none">ORDER <br/> <span className="text-red-600 italic-heavy">SUCCESSFUL</span></h1>
           <p className="text-gray-500 uppercase tracking-widest text-[10px] font-black leading-relaxed max-w-sm mx-auto">Your Samurai Gear is now being forged and will be deployed soon. Check your email for tactical tracking information.</p>
        </div>

        <div className="bg-[#fcfcfc] border border-gray-100 p-8 rounded-3xl space-y-6 w-full max-w-md mx-auto shadow-sm">
           <div className="flex items-center gap-4 text-left">
              <div className="bg-white p-3 rounded-2xl border border-gray-100 shadow-sm"><Package className="w-6 h-6 text-red-600" /></div>
              <div className="flex-1">
                 <h4 className="text-xs font-black uppercase tracking-widest text-black">ORDER #JFA2026-X7Y</h4>
                 <p className="text-[10px] font-bold text-gray-400 uppercase">Estimated Arrival: 3-5 Business Days</p>
              </div>
           </div>
           
           <div className="flex gap-4">
              <button className="flex-1 py-4 px-6 rounded-full border border-gray-200 hover:bg-black hover:text-white text-[10px] font-black uppercase tracking-widest transition-all text-black">Track Order</button>
              <button className="p-4 rounded-full border border-gray-200 hover:bg-gray-100 text-gray-500 transition-all"><Share2 className="w-5 h-5" /></button>
           </div>
        </div>

        <Link href="/" className="bg-black text-white px-10 py-5 rounded-full inline-flex items-center gap-3 text-xs font-black uppercase tracking-widest hover:bg-red-600 transition-colors">
          RETURN TO SHOP <ChevronRight className="w-4 h-4" />
        </Link>
      </motion.div>
    </div>
  );
}
