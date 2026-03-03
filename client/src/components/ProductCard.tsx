import { MessageCircle } from 'lucide-react';
import type { Product } from '@shared/schema';

interface ProductCardProps {
  product: Product;
  shopWhatsappNumber: string;
}

export function ProductCard({ product, shopWhatsappNumber }: ProductCardProps) {
  const handleOrder = () => {
    const text = `Hello! I would like to order *${product.name}* (Price: ₹${product.price}) via LocalBazaar.`;
    const url = `https://wa.me/${shopWhatsappNumber}?text=${encodeURIComponent(text)}`;
    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <div className="group flex flex-col bg-white rounded-[2rem] overflow-hidden shadow-sm border border-slate-100 hover:shadow-xl hover:border-emerald-500/20 transition-all duration-300">
      <div className="relative aspect-[4/3] bg-slate-50 overflow-hidden">
        <img 
          src={product.imageUrl} 
          alt={product.name} 
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out" 
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      </div>
      
      <div className="p-5 flex flex-col flex-1">
        <p className="text-xs font-bold text-emerald-600 uppercase tracking-wider mb-1">
          {product.category}
        </p>
        <h3 className="font-display text-lg font-bold text-slate-900 leading-tight mb-3 line-clamp-2">
          {product.name}
        </h3>
        
        <div className="mt-auto pt-2 flex items-end justify-between">
          <div className="flex items-center flex-wrap gap-2">
            <span className="text-2xl font-bold text-slate-900 font-display">₹{product.price}</span>
            {product.originalPrice && (
              <span className="text-sm font-medium text-slate-400 line-through">₹{product.originalPrice}</span>
            )}
          </div>
        </div>
        
        <button 
          onClick={handleOrder} 
          className="mt-5 w-full bg-[#25D366] hover:bg-[#20bd5a] text-white py-3.5 rounded-xl font-bold shadow-lg shadow-[#25D366]/25 flex items-center justify-center gap-2 transition-all active:scale-[0.98]"
        >
          <MessageCircle className="w-5 h-5" />
          Order on WhatsApp
        </button>
      </div>
    </div>
  );
}
