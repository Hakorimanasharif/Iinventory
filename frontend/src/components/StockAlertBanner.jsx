import { useState, useEffect } from 'react';
import { AlertCircle, X, ChevronRight, Bell } from 'lucide-react';
import { useProducts } from '../hooks/useProducts';
import { Link } from 'react-router-dom';

export default function StockAlertBanner() {
  const { products, fetchProducts } = useProducts();
  const [lowStockParts, setLowStockParts] = useState([]);
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    fetchProducts();
  }, [fetchProducts]);

  useEffect(() => {
    const low = products.filter(p => p.stock <= p.minStock);
    setLowStockParts(low);
  }, [products]);

  if (lowStockParts.length === 0 || !isVisible) return null;

  return (
    <div className="mb-6 animate-in slide-in-from-top-4 duration-500">
      <div className="bg-white border-l-4 border-red-500 rounded-2xl shadow-xl shadow-red-100/50 overflow-hidden">
        <div className="p-4 md:p-6 flex items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-red-50 text-red-600 rounded-xl animate-pulse">
              <AlertCircle className="w-6 h-6" />
            </div>
            <div>
              <h4 className="text-lg font-black text-slate-800 leading-tight">Critical Stock Alert</h4>
              <p className="text-slate-500 text-sm font-medium">
                There are <span className="text-red-600 font-bold">{lowStockParts.length} items</span> reaching or below the minimum stock level.
              </p>
            </div>
          </div>
          
          <div className="flex items-center gap-3">
            <Link 
              to="/spareparts" 
              onClick={() => setIsVisible(false)}
              className="hidden md:flex items-center gap-2 bg-slate-900 text-white px-4 py-2 rounded-xl text-xs font-bold hover:bg-slate-800 transition-colors"
            >
              View Inventory <ChevronRight className="w-4 h-4" />
            </Link>
            <button 
              onClick={() => setIsVisible(false)}
              className="p-2 hover:bg-slate-50 rounded-full text-slate-300 hover:text-slate-600 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>
        
        {/* Progress Mini Bar */}
        <div className="h-1 w-full bg-red-50">
          <div className="h-full bg-red-500 w-1/3 animate-progress"></div>
        </div>
      </div>
    </div>
  );
}
