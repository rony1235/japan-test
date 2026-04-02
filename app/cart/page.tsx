'use client';

import { useCart } from '@/context/CartContext';
import Image from 'next/image';
import Link from 'next/link';
import { Trash2, ShoppingBag, ArrowRight, CreditCard, Wallet, ChevronLeft, Shield } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';

export default function CartPage() {
  const { cart, removeFromCart, updateQuantity, getCartTotal } = useCart();
  const [loading, setLoading] = useState(false);

  const handleCheckout = async () => {
    if (cart.length === 0) return;
    setLoading(true);
    try {
      const res = await fetch('/api/checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ items: cart }),
      });
      
      const data = await res.json();
      
      if (!res.ok) {
        throw new Error(data.error || 'Failed to create checkout session');
      }

      if (data.url) {
        window.location.href = data.url;
      }
    } catch (err: any) {
      console.error('Checkout Error:', err);
      alert(`Checkout Error: ${err.message}`);
    } finally {
      setLoading(false);
    }
  };

  const handleLayerPay = async () => {
    if (cart.length === 0) return;
    setLoading(true);
    try {
      const res = await fetch('/api/layerpay', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ 
          items: cart,
          total: getCartTotal()
        }),
      });
      
      const data = await res.json();
      
      if (!res.ok) {
        throw new Error(data.error || 'Failed to create crypto invoice');
      }

      if (data.invoice_url) {
        window.location.href = data.invoice_url;
      }
    } catch (err: any) {
      console.error('LayerPay Error:', err);
      alert(`Crypto Payment Error: ${err.message}`);
    } finally {
      setLoading(false);
    }
  };


  if (cart.length === 0) {
    return (
      <div className="max-w-7xl mx-auto px-8 py-32 flex flex-col items-center justify-center gap-10 bg-white">
         <div className="relative group">
            <div className="absolute inset-0 bg-red-600 blur-[60px] opacity-10 group-hover:opacity-20 transition-opacity" />
            <ShoppingBag className="w-24 h-24 text-red-600 opacity-50 floating" />
         </div>
         <div className="text-center space-y-4">
            <h1 className="text-4xl font-black uppercase italic tracking-tighter text-black">Your Kit Bag is <span className="text-red-600">Empty</span></h1>
            <p className="text-gray-500 uppercase tracking-widest text-[10px] font-black leading-relaxed">It's time to gear up for the next match. <br/> Selection is waiting.</p>
         </div>
         <Link href="/" className="bg-black text-white px-10 py-5 rounded-full flex items-center gap-3 text-xs font-black uppercase tracking-widest hover:bg-red-600 transition-colors">
            <ArrowRight className="w-4 h-4 -rotate-180" /> RETURN TO SHOP
         </Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-8 py-20 bg-white">
      <div className="flex flex-col lg:flex-row gap-16">
        {/* Cart List */}
        <div className="flex-1 space-y-12">
          <div className="flex justify-between items-end border-b border-gray-100 pb-8">
             <h1 className="text-6xl font-black italic uppercase tracking-tighter text-black">My <span className="text-red-600 italic-heavy">Cart</span></h1>
             <span className="text-[10px] font-black uppercase tracking-widest text-gray-400 mb-2">Total Items ({cart.length})</span>
          </div>

          <div className="space-y-6">
            <AnimatePresence>
              {cart.map((item) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  className="bg-white border border-gray-100 p-6 flex gap-8 items-center group relative overflow-hidden rounded-2xl shadow-sm hover:shadow-md transition-all"
                >
                  <div className="flex-shrink-0 w-32 h-32 relative bg-gray-50 rounded-xl overflow-hidden group-hover:scale-105 transition-all">
                    <Image src={item.image} alt={item.name} fill className="object-contain p-4 drop-shadow-xl" />
                  </div>
                  
                  <div className="flex-1 space-y-4">
                    <div className="flex justify-between items-start">
                       <h3 className="text-xl font-black uppercase italic tracking-tighter leading-none text-black">{item.name}</h3>
                       <button 
                         onClick={() => removeFromCart(item.id)}
                         className="p-2 text-gray-300 hover:text-red-600 transition-colors"
                       >
                         <Trash2 className="w-4 h-4" />
                       </button>
                    </div>
                    <div className="flex gap-4 text-[10px] font-black uppercase tracking-widest text-gray-500">
                      <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-red-600" /> {item.color}</span>
                      <span>SIZE: {item.size}</span>
                    </div>
                    <div className="flex justify-between items-end">
                       <div className="flex items-center gap-4 bg-gray-50 border border-gray-100 rounded-full px-4 py-2">
                          <button onClick={() => updateQuantity(item.id, item.quantity - 1)} className="hover:text-red-600 text-xs font-bold">-</button>
                          <span className="text-sm font-black w-4 text-center">{item.quantity}</span>
                          <button onClick={() => updateQuantity(item.id, item.quantity + 1)} className="hover:text-red-600 text-xs font-bold">+</button>
                       </div>
                       <div className="text-2xl font-black text-black italic tracking-tighter">
                          ${(item.price * item.quantity).toFixed(2)}
                       </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
          
          <Link href="/" className="flex items-center gap-2 text-xs font-black uppercase tracking-widest text-gray-400 hover:text-black transition-colors w-fit">
             <ChevronLeft className="w-4 h-4" /> Continue Shopping
          </Link>
        </div>

        {/* Order Summary */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="lg:w-96 space-y-8"
        >
          <div className="bg-[#fcfcfc] border border-gray-100 p-10 rounded-3xl space-y-10 relative overflow-hidden shadow-sm">
             <h2 className="text-3xl font-black uppercase italic tracking-tighter text-black">Summary</h2>
             
             <div className="space-y-6">
                <div className="flex justify-between text-[11px] font-black uppercase tracking-widest text-gray-400">
                   <span>Subtotal</span>
                   <span className="text-black font-black">${getCartTotal().toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-[11px] font-black uppercase tracking-widest text-gray-400">
                   <span>Shipping</span>
                   <span className="text-red-600 font-black">FREE</span>
                </div>
                <div className="flex justify-between text-[11px] font-black uppercase tracking-widest text-gray-400">
                   <span>Tax</span>
                   <span className="text-black font-black">$0.00</span>
                </div>
                <hr className="border-gray-100" />
                <div className="flex justify-between text-xl font-black uppercase italic tracking-tighter">
                   <span className="text-black">Grand Total</span>
                   <span className="text-red-600 text-3xl">${getCartTotal().toFixed(2)}</span>
                </div>
             </div>

             <div className="space-y-4 pt-4">
                <button 
                   onClick={handleCheckout} 
                   disabled={loading}
                   className="bg-black text-white w-full py-5 rounded-full flex items-center justify-center gap-3 disabled:opacity-50 text-xs font-black uppercase tracking-widest hover:bg-red-600 transition-colors shadow-lg hover:shadow-red-600/20"
                >
                  {loading ? (
                    <span className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  ) : (
                    <>
                      <CreditCard className="w-4 h-4" /> CHECKOUT NOW
                    </>
                  )}
                </button>
                <div className="flex items-center gap-2 justify-center opacity-40">
                   <Shield className="w-4 h-4 text-green-500" />
                   <span className="text-[10px] uppercase font-bold tracking-widest text-black">SSL SECURE PAYMENT</span>
                </div>
             </div>

             {/* LayerPay Crypto Features */}
             <div className="bg-[#ebf5ff] rounded-2xl p-6 space-y-4 border border-blue-100 shadow-sm group">
                <div className="flex items-center justify-between">
                   <div className="flex items-center gap-3">
                      <div className="bg-white p-2 rounded-lg shadow-sm"><Wallet className="w-5 h-5 text-blue-600" /></div>
                      <span className="text-[11px] font-black uppercase tracking-widest text-blue-900">LayerPay Crypto</span>
                   </div>
                </div>
                <p className="text-[9px] font-black text-blue-800/60 uppercase leading-tight">Elite crypto deployment. <br/> Pay with BTC, ETH, SOL & more.</p>
                <button 
                 onClick={handleLayerPay}
                 disabled={loading}
                 className="w-full bg-blue-600 text-white py-3 rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-blue-700 transition-all flex items-center justify-center gap-2 group-hover:scale-[1.02] active:scale-95 shadow-md shadow-blue-600/20"
                >
                  DEPLOY CRYPTO PAYMENT <ArrowRight className="w-3 h-3" />
                </button>
                <div className="flex gap-2 font-black">
                   {['BTC', 'ETH', 'SOL', 'USDC'].map(c => (
                     <span key={c} className="text-[8px] bg-white px-2 py-1 rounded-md border border-blue-100 text-blue-600">{c}</span>
                   ))}
                </div>
             </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
