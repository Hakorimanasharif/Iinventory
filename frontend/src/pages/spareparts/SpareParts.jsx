import { useEffect, useState } from 'react';
import { Plus, Search, Filter, Download, Trash2, Edit, LayoutGrid, List, AlertCircle, Package } from 'lucide-react';
import { Link } from 'react-router-dom';
import Table from '../../components/Table.jsx';
import { useProducts } from '../../hooks/useProducts';
import { formatCurrency } from '../../utils/formatCurrency';

export default function SpareParts() {
  const { products, loading, fetchProducts, deleteProduct } = useProducts();
  const [searchTerm, setSearchTerm] = useState('');
  const [viewMode, setViewMode] = useState('table');

  useEffect(() => {
    fetchProducts();
  }, [fetchProducts]);

  const filteredProducts = products.filter(p => 
    p.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    p.sku.toLowerCase().includes(searchTerm.toLowerCase()) ||
    p.category?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this part? This action cannot be undone.')) {
      await deleteProduct(id);
    }
  };

  const headers = ['Part Name & SKU', 'Category', 'Unit Price', 'Stock Level', 'Actions'];
  
  const data = filteredProducts.map(part => ({
    details: (
      <div className="flex items-center gap-4">
        <div className="w-10 h-10 bg-slate-50 border border-slate-100 rounded-xl flex items-center justify-center text-slate-400 font-black text-[10px] uppercase shadow-sm">
          {part.sku.slice(-2)}
        </div>
        <div>
          <p className="font-bold text-slate-800 leading-tight tracking-tight">{part.name}</p>
          <p className="text-[10px] font-mono font-bold text-primary-500 uppercase tracking-[0.1em] mt-0.5">{part.sku}</p>
        </div>
      </div>
    ),
    category: (
      <span className="px-3 py-1 bg-slate-100 text-slate-500 rounded-full text-[10px] font-black uppercase tracking-widest">
        {part.category}
      </span>
    ),
    pricing: (
      <span className="font-black text-slate-900 tracking-tighter">
        {formatCurrency(part.price)}
      </span>
    ),
    inventory: (
      <div className="flex items-center gap-3">
        <div className={`w-2 h-2 rounded-full ${part.stock <= part.minStock ? 'bg-red-500 animate-pulse' : 'bg-emerald-500'}`}></div>
        <div className="flex flex-col">
          <span className={`font-black tracking-tight ${part.stock <= part.minStock ? 'text-red-600' : 'text-slate-800'}`}>
            {part.stock} <span className="text-[10px] text-slate-400 font-medium">units</span>
          </span>
          {part.stock <= part.minStock && (
            <span className="text-[8px] font-black text-red-400 uppercase tracking-widest mt-0.5">Critical Low</span>
          )}
        </div>
      </div>
    ),
    actions: (
      <div className="flex items-center gap-1">
        <Link to={`/spareparts/edit/${part._id}`} className="p-2 text-slate-400 hover:text-primary-600 hover:bg-primary-50 rounded-lg transition-all">
          <Edit className="w-4 h-4" />
        </Link>
        <button 
          onClick={() => handleDelete(part._id)}
          className="p-2 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-all"
        >
          <Trash2 className="w-4 h-4" />
        </button>
      </div>
    )
  }));

  return (
    <div className="space-y-10 animate-in fade-in slide-in-from-bottom-4 duration-500 pb-20">
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        <div>
          <h1 className="text-4xl font-black text-slate-900 tracking-tighter flex items-center gap-3">
            <Package className="w-8 h-8 text-primary-600" />
            Inventory Catalog
          </h1>
          <p className="text-slate-500 mt-1 font-medium italic">Manage master records of all spare parts and stock levels.</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="flex bg-slate-100 p-1 rounded-xl">
            <button 
              onClick={() => setViewMode('table')}
              className={`p-2 rounded-lg transition-all ${viewMode === 'table' ? 'bg-white text-primary-600 shadow-sm' : 'text-slate-400 hover:text-slate-600'}`}
            >
              <List className="w-5 h-5" />
            </button>
            <button 
              onClick={() => setViewMode('grid')}
              className={`p-2 rounded-xl transition-all ${viewMode === 'grid' ? 'bg-white text-primary-600 shadow-sm' : 'text-slate-400 hover:text-slate-600'}`}
            >
              <LayoutGrid className="w-5 h-5" />
            </button>
          </div>
          <Link to="/spareparts/add" className="btn btn-primary px-8 py-3.5 flex items-center gap-3 font-black shadow-xl shadow-primary-200">
            <Plus className="w-5 h-5" /> Add Part
          </Link>
        </div>
      </div>

      {/* Control Bar */}
      <div className="flex flex-col md:flex-row gap-4">
        <div className="relative flex-1 group">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-300 group-focus-within:text-primary-500 transition-colors" />
          <input 
            type="text" 
            placeholder="Search by part name, category or SKU number..." 
            className="input pl-12 py-4 bg-white border-slate-100 shadow-sm focus:shadow-2xl focus:shadow-primary-50 transition-all font-medium" 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <button className="btn btn-secondary py-4 px-8 flex items-center justify-center gap-3 font-bold">
          <Download className="w-5 h-5" /> Export Data
        </button>
      </div>

      {loading ? (
        <div className="flex flex-col items-center justify-center py-32 space-y-4">
          <div className="animate-spin rounded-full h-12 w-12 border-4 border-slate-100 border-b-primary-600"></div>
          <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.3em]">Syncing Database...</p>
        </div>
      ) : viewMode === 'table' ? (
        <div className="card overflow-hidden border-slate-100 shadow-2xl shadow-slate-200/50">
          <Table headers={headers} data={data} />
          {filteredProducts.length === 0 && (
            <div className="text-center py-20 bg-slate-50">
              <AlertCircle className="w-12 h-12 mx-auto mb-4 text-slate-200" />
              <p className="font-bold text-slate-400">No matching parts found.</p>
            </div>
          )}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
          {filteredProducts.map(part => (
            <div key={part._id} className="card p-6 hover:border-primary-200 hover:shadow-2xl hover:shadow-primary-100/50 transition-all duration-300 group relative overflow-hidden">
              {part.stock <= part.minStock && (
                <div className="absolute top-0 right-0 p-1.5 bg-red-500 text-white rounded-bl-xl shadow-lg">
                  <AlertCircle className="w-3 h-3 animate-pulse" />
                </div>
              )}
              <div className="flex justify-between items-start mb-6">
                <div className="w-12 h-12 bg-slate-50 rounded-xl flex items-center justify-center text-slate-300 font-black text-xs group-hover:bg-primary-50 group-hover:text-primary-500 transition-colors">
                  {part.sku.slice(-2)}
                </div>
                <div className="flex gap-1">
                  <Link to={`/spareparts/edit/${part._id}`} className="p-2 text-slate-300 hover:text-primary-600 transition-colors">
                    <Edit className="w-4 h-4" />
                  </Link>
                  <button onClick={() => handleDelete(part._id)} className="p-2 text-slate-300 hover:text-red-500 transition-colors">
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
              <div className="mb-6">
                <p className="text-[10px] font-black text-primary-500 uppercase tracking-widest mb-1">{part.sku}</p>
                <h4 className="text-lg font-black text-slate-800 line-clamp-1 group-hover:text-primary-600 transition-colors">{part.name}</h4>
                <p className="text-[10px] text-slate-400 font-bold mt-1 uppercase tracking-wider">{part.category}</p>
              </div>
              <div className="flex items-center justify-between pt-6 border-t border-slate-50">
                <div>
                  <p className="text-[8px] text-slate-400 font-black uppercase mb-1">Pricing</p>
                  <p className="font-black text-slate-900">{formatCurrency(part.price)}</p>
                </div>
                <div className="text-right">
                  <p className="text-[8px] text-slate-400 font-black uppercase mb-1">Available</p>
                  <p className={`font-black ${part.stock <= part.minStock ? 'text-red-500 animate-pulse' : 'text-emerald-500'}`}>
                    {part.stock} <span className="text-[10px] font-medium text-slate-400">pcs</span>
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
