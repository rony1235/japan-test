'use client';

import { useState } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { ShoppingCart, Zap, Star, Shield, Truck, RotateCcw, ChevronRight, ChevronDown, Plus, Minus, Heart } from 'lucide-react';
import { useCart } from '@/context/CartContext';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

const SIZES = ['S', 'M', 'L', 'XL', '2XL', '3XL'] as const;
const COLORS = [
  { name: 'Blue Samurai', value: 'blue', img: '/images/home-jersey.png' },
  { name: 'White', value: 'white', img: '/images/away-jersey.png' },
] as const;

const THUMBNAILS = [
  { id: 'main', img: '/images/home-jersey.png' },
  { id: 'detail-1', img: '/images/jersey-detail.png' },
  { id: 'away', img: '/images/away-jersey.png' },
] as const;

interface RelatedProduct {
  id: string;
  name: string;
  price: number;
  image: string;
  category: string;
}

const RELATED_PRODUCTS: RelatedProduct[] = [
  { id: 'shorts', name: 'Japan Training Shorts 2026', price: 1, category: "MEN'S", image: '/images/shorts.png' },
  { id: 'away-kit', name: 'Japan Away Jersey 2026', price: 1, category: "MEN'S", image: '/images/away-jersey.png' },
  { id: 'jacket', name: 'Japan Training Jacket', price: 1, category: "MEN'S", image: '/images/home-jersey.png' },
];

export default function ProductPage() {
  const [selectedColor, setSelectedColor] = useState<typeof COLORS[number]>(COLORS[0]);
  const [selectedSize, setSelectedSize] = useState<typeof SIZES[number]>('M');
  const [mainImage, setMainImage] = useState<string>(THUMBNAILS[0].img);
  const [quantity, setQuantity] = useState(1);
  const [activeAccordion, setActiveAccordion] = useState<string | null>('description');
  const { addToCart } = useCart();
  const router = useRouter();

  const handleAddToCart = () => {
    addToCart({
      id: `jersey-2026-${selectedColor.value}-${selectedSize}`,
      name: 'Japan Home Jersey 2026',
      price: 1,
      quantity,
      color: selectedColor.name as any,
      size: selectedSize,
      image: selectedColor.img,
    });
  };

  const handleBuyNow = () => {
    handleAddToCart();
    router.push('/cart');
  };

  return (
    <div className="bg-[#fcfcfc] text-black">
      {/* Product Details Section */}
      <div className="max-w-[1400px] mx-auto px-6 pt-12 pb-6 lg:pt-16 lg:pb-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
           
           {/* LEFT: Gallery Section (8 cols) */}
           <div className="lg:col-span-8 flex flex-col md:flex-row gap-8 items-start">
              {/* Thumbnails (Desktop) */}
              <div className="hidden md:flex flex-col gap-4 w-24 flex-shrink-0 sticky top-32">
                 {THUMBNAILS.map(t => (
                    <button 
                      key={t.id} 
                      onClick={() => setMainImage(t.img)}
                      className={`aspect-[3/4] relative bg-white border border-gray-100 overflow-hidden hover:border-black transition-all p-2 rounded-xl shadow-sm
                        ${mainImage === t.img ? 'ring-2 ring-black border-black shadow-md' : ''}`}
                    >
                      <Image src={t.img} alt={t.id} fill className="object-contain" />
                    </button>
                 ))}
              </div>

              {/* Main Image View */}
              <div className="flex-1 aspect-[4/5] max-h-[800px] w-full bg-white border border-gray-100 relative group overflow-hidden rounded-3xl shadow-sm flex items-center justify-center">
                <AnimatePresence mode="wait">
                  <motion.div 
                    key={mainImage}
                    initial={{ opacity: 0, scale: 0.98 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 1.02 }}
                    transition={{ duration: 0.3 }}
                    className="relative w-full h-full p-12 lg:p-16 flex items-center justify-center"
                  >
                    <Image src={mainImage} alt="Main Jersey Product" fill className="object-contain p-8 lg:p-12" priority />
                  </motion.div>
                </AnimatePresence>
                <div className="absolute bottom-8 right-8 flex flex-col gap-3">
                   <button className="p-4 bg-white/90 backdrop-blur rounded-full shadow-lg hover:scale-110 hover:bg-black hover:text-white transition-all">
                     <Heart className="w-5 h-5" />
                   </button>
                </div>
              </div>
           </div>

           {/* RIGHT: Product Info (4 cols) */}
           <div className="lg:col-span-4 space-y-12 lg:sticky lg:top-32 pb-20">
              <div className="space-y-6">
                 <div className="flex items-center gap-3 text-[10px] font-black uppercase tracking-widest text-[#999]">
                   <span className="hover:text-black cursor-pointer">Football</span>
                   <ChevronRight className="w-3 h-3 opacity-30" />
                   <span className="hover:text-black cursor-pointer">Japan National Team</span>
                 </div>
                 <h1 className="text-5xl font-black uppercase italic tracking-tighter leading-none italic-heavy">
                   Japan Home <br/> Kit 2026
                 </h1>
                 <div className="flex items-end gap-4">
                   <span className="text-4xl font-bold tracking-tight">$1.00</span>
                   <span className="text-[10px] font-black text-green-600 bg-green-50 px-3 py-1 rounded-full tracking-widest uppercase mb-1 flex items-center gap-1">
                      <div className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" /> In Stock
                   </span>
                 </div>
              </div>

              {/* Selection Options */}
              <div className="space-y-8">
                 {/* Color Selector */}
                 <div className="space-y-4">
                    <span className="text-[10px] font-black uppercase tracking-widest text-gray-400">COLOUR: {selectedColor.name.toUpperCase()}</span>
                    <div className="flex gap-2">
                       {COLORS.map(c => (
                          <button 
                            key={c.name} 
                            onClick={() => { setSelectedColor(c); setMainImage(c.img); }}
                            className={`w-12 h-12 border p-1 rounded-sm flex items-center justify-center transition-all 
                              ${selectedColor.name === c.name ? 'ring-1 ring-black border-black' : 'border-gray-200 hover:border-black'}`}
                          >
                             <div className={`w-full h-full rounded-sm ${c.value === 'blue' ? 'bg-[#002B7F]' : 'bg-white border border-gray-100'}`} title={c.name} />
                          </button>
                       ))}
                    </div>
                 </div>

                 {/* Size Selector */}
                 <div className="space-y-4">
                    <div className="flex justify-between items-center text-[10px] font-black uppercase tracking-widest text-gray-400">
                       <span>SIZE: {selectedSize}</span>
                       <button className="underline underline-offset-4 hover:text-black">SIZE GUIDE</button>
                    </div>
                    <div className="grid grid-cols-6 gap-2">
                       {SIZES.map(s => (
                          <button 
                            key={s} 
                            onClick={() => setSelectedSize(s)}
                            className={`h-12 border flex items-center justify-center transition-all text-xs font-black rounded-sm
                              ${selectedSize === s ? 'bg-black text-white border-black' : 'bg-white text-black border-gray-200 hover:border-black'}`}
                          >
                            {s}
                          </button>
                       ))}
                    </div>
                 </div>

                 {/* Quantity & Add to Cart */}
                 <div className="space-y-4 pt-4">
                    <div className="flex gap-3 h-14">
                       {/* Quantity Control */}
                       <div className="flex items-center border border-gray-200 bg-white rounded-sm px-2">
                          <button onClick={() => setQuantity(q => Math.max(1, q-1))} className="p-3 hover:text-red-600 transition-colors"><Minus className="w-4 h-4" /></button>
                          <span className="w-10 text-center font-black text-sm">{quantity}</span>
                          <button onClick={() => setQuantity(q => q+1)} className="p-3 hover:text-green-600 transition-colors"><Plus className="w-4 h-4" /></button>
                       </div>
                       
                       <button 
                         onClick={handleAddToCart}
                         className="flex-1 bg-black hover:bg-neutral-800 text-white px-8 py-4 text-xs font-black uppercase tracking-widest flex items-center justify-center gap-3 transition-all rounded-sm active:scale-95"
                       >
                         <ShoppingCart className="w-4 h-4" /> Add to Kit Bag
                       </button>
                    </div>
                    <button 
                      onClick={handleBuyNow}
                      className="w-full border border-black hover:bg-black hover:text-white py-4 text-xs font-black uppercase tracking-widest transition-all rounded-sm flex items-center justify-center gap-2"
                    >
                      Instant Buy <Zap className="w-4 h-4" />
                    </button>
                 </div>
              </div>

              {/* Delivery Benefits */}
              <div className="grid grid-cols-2 gap-4 pt-4 border-t border-gray-100">
                 <div className="flex items-center gap-3">
                    <Truck className="w-5 h-5 text-[#999]" />
                    <div>
                       <p className="text-[10px] font-black uppercase tracking-tighter">Fast Delivery</p>
                       <p className="text-[9px] font-bold text-gray-400">3-5 Business Days</p>
                    </div>
                 </div>
                 <div className="flex items-center gap-3">
                    <RotateCcw className="w-5 h-5 text-[#999]" />
                    <div>
                       <p className="text-[10px] font-black uppercase tracking-tighter">100 Day Returns</p>
                       <p className="text-[9px] font-bold text-gray-400">Tactical Shield Promise</p>
                    </div>
                 </div>
              </div>

              {/* Details Accordions */}
              <div className="pt-6">
                 {[
                   { id: 'description', title: 'Tactical Specification' },
                   { id: 'materials', title: 'Materials & Fabric' },
                   { id: 'features', title: 'Kit Features' }
                 ].map(item => (
                   <div key={item.id} className="border-b border-gray-100">
                      <button 
                        onClick={() => setActiveAccordion(activeAccordion === item.id ? null : item.id)}
                        className="w-full py-5 flex justify-between items-center text-[11px] font-black uppercase tracking-widest text-left"
                      >
                         {item.title}
                         <ChevronDown className={`w-4 h-4 transition-transform duration-300 ${activeAccordion === item.id ? 'rotate-180' : ''}`} />
                      </button>
                      <motion.div 
                        initial={false}
                        animate={{ height: activeAccordion === item.id ? 'auto' : 0, opacity: activeAccordion === item.id ? 1 : 0 }}
                        className="overflow-hidden"
                      >
                         <div className="pb-6 text-xs text-gray-500 leading-relaxed font-bold uppercase tracking-tight">
                            {item.id === 'description' && (
                              <p>Part of the official Japan National Team collection for the 2026 World Stage. Engineering with HEAT.RDY technology to maximize airflow and keep you cool under tactical pressure. Inspired by the blue wave of the Pacific.</p>
                            )}
                            {item.id === 'materials' && (
                              <p>100% recycled polyester mock eyelet. Lightweight, moisture-wicking fabric designed for peak elite performance. Tactical woven crest and high-quality heat-transfer logos.</p>
                            )}
                            {item.id === 'features' && (
                              <ul className="list-disc pl-5 space-y-2">
                                <li>Ribbed crewneck</li>
                                <li>AEROREADY moisture absorbing technology</li>
                                <li>Droptail hem for added coverage</li>
                                <li>Custom tactical patch on hem</li>
                              </ul>
                            )}
                         </div>
                      </motion.div>
                   </div>
                 ))}
              </div>
           </div>
        </div>

        <div className="mt-4">
           <hr className="border-gray-100 mb-12" />
           <div className="flex justify-between items-end mb-12">
              <h2 className="text-3xl font-black uppercase italic tracking-tighter italic-heavy leading-none">Related <br/> <span className="text-red-600">Products</span></h2>
              <Link href="#" className="text-[10px] font-black uppercase tracking-widest underline decoration-2 decoration-red-600 hover:text-red-600 transition-colors">See the full collection</Link>
           </div>
           
           <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              {RELATED_PRODUCTS.map(p => (
                 <motion.div 
                   key={p.id}
                   whileHover={{ y: -6 }}
                   className="group relative flex flex-col gap-4"
                 >
                    <div className="aspect-[3/4] bg-white border border-gray-50 rounded-lg p-6 overflow-hidden flex items-center justify-center">
                       <Image src={p.image} alt={p.name} fill className="object-contain p-8 group-hover:scale-110 transition-transform duration-500" />
                       <div className="absolute top-4 left-4 bg-black text-white text-[9px] font-black px-2 py-1 tracking-widest uppercase">New Drop</div>
                    </div>
                    <div className="space-y-1">
                       <p className="text-[9px] font-black tracking-widest text-gray-400 uppercase">{p.category}</p>
                       <h4 className="text-xs font-black uppercase tracking-tight group-hover:text-red-600 transition-colors">{p.name}</h4>
                       <p className="font-bold text-sm text-black">${p.price.toFixed(2)}</p>
                    </div>
                 </motion.div>
              ))}
              
              {/* SEE MORE */}
              <div className="hidden md:flex flex-col items-center justify-center border border-dashed border-gray-200 rounded-lg p-6 group hover:border-black transition-colors cursor-pointer">
                 <div className="w-12 h-12 rounded-full bg-gray-50 flex items-center justify-center mb-4 group-hover:bg-black group-hover:text-white transition-colors">
                    <ChevronRight className="w-6 h-6" />
                 </div>
                 <span className="text-[10px] font-black uppercase tracking-widest">More Squad Gear</span>
              </div>
           </div>
        </div>
      </div>
      
      {/* FINAL FOOTER */}
      <footer className="footer-gradient pt-24 px-8 text-black border-t border-gray-100 bg-white">
          <div className="max-w-[1400px] mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 border-b border-gray-50 pb-24">
             <div className="space-y-8">
                <h3 className="text-3xl font-black uppercase italic tracking-tighter leading-none">JFA <br/> <span className="text-red-600">OFFICIAL</span></h3>
                <p className="text-[10px] font-bold text-gray-500 leading-relaxed uppercase tracking-widest max-w-[200px]">Strategic gear for the world's most elite squad. Engineered for victory. Worldwide deployment enabled.</p>
                <div className="flex gap-4">
                   <div className="w-10 h-10 border border-gray-100 rounded-full flex items-center justify-center hover:bg-black hover:text-white transition-all cursor-pointer"><Star className="w-4 h-4" /></div>
                   <div className="w-10 h-10 border border-gray-100 rounded-full flex items-center justify-center hover:bg-black hover:text-white transition-all cursor-pointer"><Star className="w-4 h-4" /></div>
                   <div className="w-10 h-10 border border-gray-100 rounded-full flex items-center justify-center hover:bg-black hover:text-white transition-all cursor-pointer"><Star className="w-4 h-4" /></div>
                </div>
             </div>

             {[
               { title: 'TACTICAL INFO', links: ['About JFA', 'News Hub', 'Return Policy', 'Deployment Status', 'Tactical HQ'] },
               { title: 'GEAR CATEGORIES', links: ['Home Jersey', 'Away Kit', 'Training Range', 'Socks & Accs', 'Fan Edition'] },
               { title: 'COMMAND SUPPORT', links: ['Report Bug', 'Mission Help', 'Crypto Support', 'Stripe Secure', 'Direct Comms'] }
             ].map(col => (
               <div key={col.title} className="space-y-8 mt-4 md:mt-0">
                  <h4 className="text-[11px] font-black uppercase tracking-[0.25em] text-black/40">{col.title}</h4>
                  <ul className="space-y-4">
                     {col.links.map(link => (
                        <li key={link}>
                           <a href="#" className="text-[10px] font-black text-gray-500 uppercase hover:text-red-600 transition-colors tracking-widest">{link}</a>
                        </li>
                     ))}
                  </ul>
               </div>
             ))}
          </div>
          <div className="max-w-[1400px] mx-auto py-12 flex flex-col lg:flex-row justify-between items-center gap-8">
             <div className="flex flex-col gap-2">
                <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">© 2026 Japan National Football Federation. All Rights Reserved.</p>
                <div className="flex gap-6 text-[9px] font-black text-gray-300 uppercase tracking-widest">
                   <a href="#" className="hover:text-black">Privacy Protocol</a>
                   <a href="#" className="hover:text-black">Terms of Operation</a>
                   <a href="#" className="hover:text-black">Return Logic</a>
                </div>
             </div>
             
             <div className="flex items-center gap-6">
                <div className="flex flex-col items-end">
                   <span className="text-[10px] font-black text-black/30 uppercase tracking-widest">Deployments Powered By</span>
                   <span className="text-xs font-black italic tracking-tighter">STRIPE <span className="text-red-600">& CRYPTO</span></span>
                </div>
                <div className="flex gap-3">
                   <div className="bg-gray-50 border border-gray-100 w-12 h-8 rounded-sm flex items-center justify-center font-black text-[9px] text-[#999]">VISA</div>
                   <div className="bg-gray-50 border border-gray-100 w-12 h-8 rounded-sm flex items-center justify-center font-black text-[9px] text-[#999]">BTC</div>
                   <div className="bg-gray-50 border border-gray-100 w-12 h-8 rounded-sm flex items-center justify-center font-black text-[9px] text-[#999]">USDC</div>
                </div>
             </div>
          </div>
      </footer>
    </div>
  );
}
