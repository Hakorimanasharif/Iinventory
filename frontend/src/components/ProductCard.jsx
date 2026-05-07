import { Package, TrendingUp, AlertTriangle } from 'lucide-react';

export default function ProductCard({ name, stock, category, price, status }) {
  const isLowStock = stock < 10;

  return (
    <div className="card group hover:border-primary-200 transition-all duration-300">
      <div className="p-5">
        <div className="flex justify-between items-start mb-4">
          <div className="p-3 bg-slate-50 rounded-xl group-hover:bg-primary-50 transition-colors">
            <Package className="w-6 h-6 text-slate-400 group-hover:text-primary-600 transition-colors" />
          </div>
          <span className={`px-2.5 py-1 rounded-full text-xs font-semibold ${
            isLowStock ? 'bg-red-50 text-red-600' : 'bg-emerald-50 text-emerald-600'
          }`}>
            {isLowStock ? 'Low Stock' : 'In Stock'}
          </span>
        </div>
        
        <h3 className="font-bold text-slate-800 text-lg mb-1">{name}</h3>
        <p className="text-sm text-slate-500 mb-4">{category}</p>
        
        <div className="flex items-end justify-between">
          <div>
            <span className="block text-2xl font-black text-slate-900">{stock}</span>
            <span className="text-xs font-medium text-slate-400 uppercase tracking-wider">Available Units</span>
          </div>
          <div className="text-right">
            <span className="block text-lg font-bold text-primary-600">${price}</span>
            <span className="text-xs font-medium text-slate-400 uppercase tracking-wider">Unit Price</span>
          </div>
        </div>
      </div>
      
      <div className="px-5 py-3 bg-slate-50 border-t border-slate-100 flex items-center justify-between">
        <button className="text-sm font-semibold text-primary-600 hover:text-primary-700 transition-colors">View Details</button>
        {isLowStock && <AlertTriangle className="w-4 h-4 text-amber-500" />}
      </div>
    </div>
  );
}
