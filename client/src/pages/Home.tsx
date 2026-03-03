import { useState } from "react";
import { MapPin, User, Search, ChevronDown, Store } from "lucide-react";
import { useShops } from "@/hooks/use-shops";
import { CategoryFilter } from "@/components/CategoryFilter";
import { ShopCard } from "@/components/ShopCard";

export default function Home() {
  const [location, setLocation] = useState("Pedgadi");
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");

  const { data: shops, isLoading } = useShops({ location, search, category });

  return (
    <div className="min-h-screen bg-[#F8FAFC] pb-24">
      {/* Curved Emerald Header */}
      <header className="bg-emerald-900 text-white pt-12 pb-8 px-4 sm:px-6 sticky top-0 z-20 rounded-b-[2.5rem] shadow-xl shadow-emerald-900/10">
        <div className="max-w-5xl mx-auto">
          <div className="flex justify-between items-center mb-8">
            <div>
              <p className="text-emerald-300 text-xs font-bold uppercase tracking-wider mb-1">Your Location</p>
              <div className="flex items-center gap-2 cursor-pointer group">
                <MapPin className="w-5 h-5 text-emerald-400 group-hover:text-white transition-colors" />
                <select
                  className="bg-transparent text-2xl font-display font-bold outline-none appearance-none cursor-pointer"
                  value={location}
                  onChange={e => setLocation(e.target.value)}
                >
                  <option value="Pedgadi" className="text-black">Pedgadi</option>
                  <option value="Downtown" className="text-black">Downtown</option>
                  <option value="Uptown" className="text-black">Uptown</option>
                </select>
                <ChevronDown className="w-5 h-5 text-emerald-400 mt-1" />
              </div>
            </div>
            <div className="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center backdrop-blur-md border border-white/20 hover:bg-white/20 transition-colors cursor-pointer shadow-inner">
              <User className="w-6 h-6" />
            </div>
          </div>
          
          <div className="relative group">
            <input
              type="text"
              placeholder="Search for groceries, electronics, shoes..."
              value={search}
              onChange={e => setSearch(e.target.value)}
              className="w-full bg-white text-slate-900 px-6 py-4 rounded-2xl shadow-lg focus:outline-none focus:ring-4 focus:ring-emerald-500/30 transition-all font-medium placeholder:text-slate-400 text-lg"
            />
            <Search className="absolute right-6 top-1/2 -translate-y-1/2 text-emerald-600 w-6 h-6 group-focus-within:text-emerald-800 transition-colors" />
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-5xl mx-auto px-4 sm:px-6 mt-8">
        <CategoryFilter activeCategory={category} onChange={setCategory} />
        
        <div className="mt-6">
          <div className="flex items-center justify-between mb-6">
             <h2 className="font-display text-2xl font-bold text-slate-900">Nearby Shops</h2>
             <span className="text-sm font-bold text-emerald-600 bg-emerald-50 px-3 py-1 rounded-full">{shops?.length || 0} found</span>
          </div>

          {isLoading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {[1, 2, 3, 4].map(i => (
                <div key={i} className="bg-white rounded-[2rem] h-36 border border-slate-100 animate-pulse flex gap-4 p-3">
                   <div className="w-28 h-28 bg-slate-100 rounded-[1.5rem]" />
                   <div className="flex-1 py-2 pr-4">
                      <div className="w-16 h-4 bg-slate-100 rounded-md mb-3" />
                      <div className="w-full h-6 bg-slate-100 rounded-md mb-3" />
                      <div className="w-1/2 h-4 bg-slate-100 rounded-md" />
                   </div>
                </div>
              ))}
            </div>
          ) : shops?.length === 0 ? (
            <div className="text-center py-20 px-4 bg-white rounded-[2rem] border border-slate-100 shadow-sm mt-4">
              <div className="w-24 h-24 bg-emerald-50 rounded-full flex items-center justify-center mx-auto mb-6">
                 <Store className="w-12 h-12 text-emerald-600" />
              </div>
              <h3 className="font-display text-2xl font-bold text-slate-900 mb-2">No shops found</h3>
              <p className="text-slate-500 max-w-md mx-auto">We couldn't find any shops matching your criteria. Try exploring other categories or locations.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {shops?.map((shop, i) => (
                <ShopCard key={shop.id} shop={shop} index={i} />
              ))}
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
