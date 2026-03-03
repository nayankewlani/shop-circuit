import { Link } from 'wouter';
import { MapPin, Star, ChevronRight } from 'lucide-react';
import { motion } from 'framer-motion';
import type { Shop } from '@shared/schema';

export function ShopCard({ shop, index }: { shop: Shop, index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: index * 0.05 }}
    >
      <Link href={`/shops/${shop.id}`} className="block group">
        <div className="bg-white rounded-[2rem] p-3 shadow-sm border border-slate-100 hover:shadow-xl hover:border-emerald-500/30 transition-all duration-300 flex gap-4 items-center relative overflow-hidden">
           <img 
              src={shop.imageUrl} 
              alt={shop.name} 
              className="w-28 h-28 rounded-[1.5rem] object-cover group-hover:scale-105 transition-transform duration-500" 
            />
           
           <div className="flex-1 py-1 pr-2">
              <div className="flex justify-between items-start">
                <p className="text-xs font-bold text-emerald-600 uppercase tracking-wider">{shop.category}</p>
                <div className="flex items-center gap-1 bg-amber-50 text-amber-600 px-2 py-0.5 rounded-lg text-xs font-bold">
                   <Star className="w-3.5 h-3.5 fill-current" /> {shop.rating}
                </div>
              </div>
              
              <h3 className="font-display font-bold text-xl text-slate-900 mt-1 mb-1 leading-tight group-hover:text-emerald-700 transition-colors line-clamp-1">
                {shop.name}
              </h3>
              
              <div className="flex items-center gap-1.5 text-sm text-slate-500 font-medium">
                 <MapPin className="w-4 h-4 text-slate-400" /> {shop.location}
              </div>
           </div>
           
           <div className="w-10 h-10 bg-emerald-50 rounded-full flex items-center justify-center mr-3 text-emerald-600 opacity-0 group-hover:opacity-100 -translate-x-4 group-hover:translate-x-0 transition-all duration-300 shrink-0 shadow-sm">
              <ChevronRight className="w-5 h-5" />
           </div>
        </div>
      </Link>
    </motion.div>
  );
}
