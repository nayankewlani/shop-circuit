import { useRoute, Link } from "wouter";
import { ArrowLeft, MapPin, Star, ShoppingBag, Store } from "lucide-react";
import { useShop } from "@/hooks/use-shops";
import { ProductCard } from "@/components/ProductCard";

export default function ShopDetails() {
  const [match, params] = useRoute("/shops/:id");
  const shopId = params?.id ? parseInt(params.id) : 0;
  const { data: shop, isLoading, error } = useShop(shopId);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-slate-50 animate-pulse">
         <div className="h-80 bg-slate-200" />
         <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8">
            <div className="w-1/3 h-8 bg-slate-200 rounded-md mb-8" />
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
               {[1, 2, 3, 4, 5, 6].map((i) => (
                 <div key={i} className="h-96 bg-white rounded-[2rem] border border-slate-100" />
               ))}
            </div>
         </div>
      </div>
    );
  }

  if (error || !shop) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center p-4 text-center bg-slate-50">
         <div className="w-24 h-24 bg-red-100 rounded-full flex items-center justify-center text-red-500 mb-6">
           <Store className="w-12 h-12" />
         </div>
         <h2 className="font-display text-3xl font-bold text-slate-900 mb-3">Shop not found</h2>
         <p className="text-slate-500 max-w-sm mb-8 text-lg">We couldn't locate this shop. It might have been removed or is temporarily unavailable.</p>
         <Link href="/" className="bg-emerald-600 hover:bg-emerald-700 transition-colors text-white px-8 py-4 rounded-xl font-bold shadow-lg shadow-emerald-600/30">
           Browse Local Shops
         </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 pb-24">
      {/* Hero Section */}
      <div className="relative h-80 lg:h-96">
         <div className="absolute inset-0 bg-gradient-to-t from-slate-900/90 via-slate-900/40 to-transparent z-10" />
         {/* hero background shop image */}
         <img src={shop.imageUrl} alt={shop.name} className="w-full h-full object-cover" />
         
         <div className="absolute top-12 left-4 z-20">
            <Link href="/">
              <div className="w-12 h-12 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center text-white cursor-pointer hover:bg-white/40 transition-colors border border-white/20 shadow-lg">
                 <ArrowLeft className="w-6 h-6" />
              </div>
            </Link>
         </div>
         
         <div className="absolute bottom-8 left-4 right-4 sm:left-6 sm:right-6 lg:left-8 z-20 text-white max-w-5xl mx-auto">
            <div className="flex items-center gap-3 mb-3">
               <span className="bg-emerald-500 text-white text-xs font-bold px-3 py-1.5 rounded-md uppercase tracking-widest shadow-md">
                 {shop.category}
               </span>
               <div className="flex items-center gap-1.5 bg-white/20 backdrop-blur-md px-3 py-1.5 rounded-md text-sm font-bold border border-white/20 shadow-md">
                  <Star className="w-4 h-4 fill-amber-400 text-amber-400" /> {shop.rating} 
                  <span className="text-white/80 ml-1 font-medium">({shop.reviewCount} reviews)</span>
               </div>
            </div>
            
            <h1 className="font-display text-4xl lg:text-5xl font-extrabold mb-2 shadow-black/50 drop-shadow-lg">
              {shop.name}
            </h1>
            
            <p className="flex items-center gap-2 opacity-90 font-medium drop-shadow-md text-lg">
               <MapPin className="w-5 h-5" /> {shop.location}
            </p>
         </div>
      </div>

      {/* Main Content */}
      <main className="max-w-5xl mx-auto px-4 sm:px-6 py-10">
        <div className="flex items-center justify-between mb-8">
          <h2 className="font-display text-2xl lg:text-3xl font-bold text-slate-900 flex items-center gap-3">
            <ShoppingBag className="w-8 h-8 text-emerald-600" /> Available Products
          </h2>
          <span className="text-sm font-bold text-slate-500 bg-slate-200 px-3 py-1.5 rounded-full">{shop.products.length} items</span>
        </div>
        
        {shop.products.length === 0 ? (
           <div className="text-center py-16 px-4 bg-white rounded-[2rem] border border-slate-100 shadow-sm">
              <ShoppingBag className="w-16 h-16 text-slate-300 mx-auto mb-4" />
              <h3 className="font-display text-2xl font-bold text-slate-900 mb-2">No products yet</h3>
              <p className="text-slate-500">This shop hasn't listed any products yet. Check back soon!</p>
           </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
             {shop.products.map(product => (
               <ProductCard 
                 key={product.id} 
                 product={product} 
                 shopWhatsappNumber={shop.whatsappNumber} 
               />
             ))}
          </div>
        )}
      </main>
    </div>
  );
}
