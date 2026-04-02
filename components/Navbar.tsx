'use client';

import Link from 'next/link';
import { ShoppingCart, Menu, Globe } from 'lucide-react';
import { useCart } from '@/context/CartContext';
import { motion } from 'framer-motion';

export default function Navbar() {
  const { cart } = useCart();
  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <nav className="fixed top-0 left-0 w-full z-50 px-8 py-4 backdrop-blur-md bg-white/70 border-b border-gray-100">
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        <Link href="/" className="flex items-center gap-3">
           <div className="w-10 h-10 bg-black rounded-full flex items-center justify-center p-1 overflow-hidden shadow-lg group transform transition-all hover:scale-110">
             <div className="bg-red-600 w-full h-full rounded-full transition-transform group-hover:scale-105" />
           </div>
           <span className="text-xl font-black uppercase italic tracking-tighter text-black">JP <span className="text-red-600">soccer</span></span>
        </Link>

        <div className="hidden md:flex gap-10 items-center">
          <Link href="/" className="text-xs font-bold uppercase tracking-widest text-black hover:text-red-600 transition-colors relative group">
            Jersey
             <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-red-600 transition-all group-hover:w-full" />
          </Link>
          <a href="#" className="text-xs font-bold uppercase tracking-widest text-gray-400 cursor-not-allowed">Teams</a>
          <a href="#" className="text-xs font-bold uppercase tracking-widest text-gray-400 cursor-not-allowed">Stadiums</a>
        </div>

        <div className="flex items-center gap-8">
           <div className="hidden sm:flex items-center gap-2 opacity-50 cursor-pointer hover:opacity-100 transition-opacity">
              <Globe className="w-4 h-4" />
              <span className="text-[10px] uppercase font-bold tracking-widest">JP-EN</span>
           </div>
           
           <Link href="/cart" className="relative group p-2">
             <ShoppingCart className="w-6 h-6 text-black transition-colors group-hover:text-red-600" />
             {cartCount > 0 && (
               <motion.span 
                 initial={{ scale: 0 }}
                 animate={{ scale: 1 }}
                 key={cartCount}
                 className="absolute -top-1 -right-1 bg-red-600 text-white text-[10px] font-black w-5 h-5 rounded-full flex items-center justify-center border-2 border-white"
               >
                 {cartCount}
               </motion.span>
             )}
           </Link>
           <button className="md:hidden">
              <Menu className="w-6 h-6" />
           </button>
        </div>
      </div>
    </nav>
  );
}
