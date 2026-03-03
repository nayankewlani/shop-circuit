import { Store, ShoppingBasket, Monitor, Footprints, Pill } from 'lucide-react';
import { motion } from 'framer-motion';

const categories = [
  { id: '', name: 'All Shops', icon: Store },
  { id: 'Groceries', name: 'Groceries', icon: ShoppingBasket },
  { id: 'Electronics', name: 'Electronics', icon: Monitor },
  { id: 'Footwear', name: 'Footwear', icon: Footprints },
  { id: 'Pharmacy', name: 'Pharmacy', icon: Pill },
];

interface CategoryFilterProps {
  activeCategory: string;
  onChange: (catId: string) => void;
}

export function CategoryFilter({ activeCategory, onChange }: CategoryFilterProps) {
  return (
    <div className="flex gap-4 overflow-x-auto pb-6 pt-2 hide-scrollbar -mx-4 px-4 sm:mx-0 sm:px-0">
      {categories.map((cat, i) => {
        const isActive = activeCategory === cat.id;
        const Icon = cat.icon;
        
        return (
          <motion.button
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }}
            key={cat.name}
            onClick={() => onChange(cat.id)}
            className={`
              flex flex-col items-center justify-center min-w-[90px] h-[100px] rounded-3xl transition-all duration-300 flex-shrink-0
              ${isActive 
                ? 'bg-emerald-600 text-white shadow-xl shadow-emerald-600/30 -translate-y-1' 
                : 'bg-white text-slate-500 border border-slate-100 shadow-sm hover:border-emerald-200 hover:text-emerald-600 hover:shadow-md'
              }
            `}
          >
            <Icon className={`w-8 h-8 mb-2 ${isActive ? 'text-white' : 'text-current'}`} />
            <span className="text-xs font-bold tracking-wide">{cat.name}</span>
          </motion.button>
        )
      })}
    </div>
  );
}
