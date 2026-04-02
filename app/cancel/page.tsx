'use client';

import Link from 'next/link';
import { XCircle, ShoppingCart, RefreshCcw, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';

export default function CancelPage() {
  return (
    <div className="max-w-7xl mx-auto px-8 py-32 flex flex-col items-center justify-center relative overflow-hidden bg-white">
      {/* Light Red Backdrop */}
      <div className="absolute inset-0 bg-red-600/5 blur-[150px] -z-10 rounded-full" />
      
      <motion.div
        initial={{ scale: 0.5, opacity: 0, rotate: -45 }}
        animate={{ scale: 1, opacity: 1, rotate: 0 }}
        transition={{ type: 'spring', stiffness: 200, damping: 20 }}
      >
        <XCircle className="w-24 h-24 text-red-600 relative z-10" />
      </motion.div>

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="text-center space-y-10 mt-10"
      >
        <div className="space-y-4">
           <span className="text-[10px] font-black uppercase tracking-widest text-red-600 bg-red-600/10 px-4 py-1 rounded-full border border-red-600/20">PAYMENT ABORTED</span>
           <h1 className="text-6xl font-black italic uppercase tracking-tighter text-black">Tactical <br/> <span className="text-red-600 italic-heavy">Withdrawal</span></h1>
           <p className="text-gray-500 uppercase tracking-widest text-[10px] font-black leading-relaxed max-w-sm mx-auto">Strategic error in deployment? Don't worry, your selections are still waiting for you in the locker room.</p>
        </div>

        <div className="flex flex-col sm:flex-row gap-6 pt-4 justify-center">
           <Link href="/cart" className="bg-white border border-gray-200 px-10 py-5 rounded-full flex items-center justify-center gap-3 text-xs font-black uppercase tracking-widest hover:bg-gray-100 transition-all text-black">
             <ShoppingCart className="w-4 h-4" /> REVIEW CART
           </Link>
           <Link href="/" className="bg-black text-white px-10 py-5 rounded-full inline-flex items-center justify-center gap-3 text-xs font-black uppercase tracking-widest hover:bg-red-600 transition-all shadow-lg hover:shadow-red-600/20">
             RESUME DEPLOYMENT <ArrowRight className="w-4 h-4 ml-2" />
           </Link>
        </div>
        
        <div className="flex justify-center items-center gap-2 opacity-50">
           <RefreshCcw className="w-4 h-4 text-gray-500" />
           <span className="text-[10px] uppercase font-bold tracking-widest">TRANSACTION CANCELLED WITHOUT CHARGES</span>
        </div>
      </motion.div>
    </div>
  );
}
