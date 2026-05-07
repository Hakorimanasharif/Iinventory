import { useState, useEffect } from 'react';
import { ArrowDownLeft, Save, Package, Truck, User, Calendar, Hash, Search, ArrowRight, Trash2, Edit } from 'lucide-react';
import { useProducts } from '../../hooks/useProducts';
import Table from '../../components/Table.jsx';
import Alert from '../../components/Alert.jsx';

export default function StockIn() {
  const { products, stockInHistory, addStockIn, fetchProducts, loading } = useProducts();
  const [partSearch, setPartSearch] = useState('');
  const [formData, setFormData] = useState({
    part: '',
    supplier: '',
    quantity: '',
    date: new Date().toISOString().split('T')[0],
    notes: ''
  });
  const [status, setStatus] = useState({ type: '', message: '' });

  useEffect(() => {
    fetchProducts();
  }, [fetchProducts]);

  useEffect(() => {
    if (products.length > 0 && !formData.part) {
      setFormData(prev => ({ ...prev, part: products[0]._id }));
    }
  }, [products, formData.part]);

  const filteredParts = products.filter(p => 
    p.name.toLowerCase().includes(partSearch.toLowerCase()) || 
    p.sku.toLowerCase().includes(partSearch.toLowerCase())
  );

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.part) return setStatus({ type: 'error', message: 'Please select a spare part' });
    
    try {
      await addStockIn(formData);
      resetForm();
      setStatus({ type: 'success', message: 'Stock-in record saved successfully!' });
    } catch (err) {
      setStatus({ type: 'error', message: err.response?.data?.message || 'Failed to save record' });
    }
  };

  const resetForm = () => {
    setFormData({
      part: products[0]?._id || '',
      supplier: '',
      quantity: '',
      date: new Date().toISOString().split('T')[0],
      notes: ''
    });
    setPartSearch('');
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const headers = ['ID', 'Spare Part', 'Supplier', 'Quantity', 'Date'];
  
  const data = stockInHistory.map(item => ({
    id: <span className="text-xs font-mono text-slate-400">{item._id.slice(-6).toUpperCase()}</span>,
    part: (
      <div>
        <p className="font-bold text-slate-800">{item.part?.name}</p>
        <p className="text-[10px] text-slate-400 font-mono">{item.part?.sku}</p>
      </div>
    ),
    supplier: item.supplier,
    quantity: <span className="text-emerald-600 font-bold">+{item.quantity}</span>,
    date: new Date(item.date).toLocaleDateString(),
  }));

  return (
    <div className="space-y-12 animate-in fade-in slide-in-from-bottom-4 duration-500 pb-20">
      <div>
        <h1 className="text-3xl font-black text-slate-900 tracking-tight">Stock In Management</h1>
        <p className="text-slate-500 mt-1">Record and track all incoming spare parts inventory.</p>
      </div>

      {status.message && (
        <Alert variant={status.type} message={status.message} onClose={() => setStatus({ type: '', message: '' })} />
      )}

      {/* TOP SECTION: Form (Using Stock Out Colors: Primary Blue) */}
      <section className="card overflow-hidden border-2 border-primary-100 shadow-xl shadow-primary-50/50">
        <div className="px-8 py-5 bg-primary-600 text-white flex items-center justify-between">
          <h3 className="font-bold flex items-center gap-2">
            <ArrowDownLeft className="w-5 h-5" />
            Record New Stock In
          </h3>
          <div className="text-[10px] font-black uppercase tracking-widest bg-white/20 px-3 py-1 rounded-full">
            Inbound Entry
          </div>
        </div>

        <form className="p-8 md:p-10 space-y-8" onSubmit={handleSubmit}>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Searchable Spare Part Selection */}
            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Spare Part Selection</label>
              <div className="space-y-2">
                <div className="relative group">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 group-focus-within:text-primary-500 transition-colors" />
                  <input 
                    type="text" 
                    placeholder="Search parts..." 
                    className="input pl-10 py-2 text-sm bg-slate-50 border-slate-100 focus:bg-white"
                    value={partSearch}
                    onChange={(e) => setPartSearch(e.target.value)}
                  />
                </div>
                <select 
                  name="part"
                  value={formData.part}
                  onChange={handleChange}
                  className="input font-bold"
                  required
                >
                  {filteredParts.map(p => (
                    <option key={p._id} value={p._id}>{p.name} ({p.sku})</option>
                  ))}
                </select>
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Supplier Name</label>
              <input 
                name="supplier"
                value={formData.supplier}
                onChange={handleChange}
                type="text" 
                placeholder="e.g. Global Motors" 
                className="input" 
                required 
              />
            </div>

            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Quantity to Add</label>
              <input 
                name="quantity"
                value={formData.quantity}
                onChange={handleChange}
                type="number" 
                placeholder="0" 
                min="1"
                className="input font-black text-primary-600" 
                required 
              />
            </div>

            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Arrival Date</label>
              <input 
                name="date"
                value={formData.date}
                onChange={handleChange}
                type="date" 
                max={new Date().toISOString().split('T')[0]}
                className="input" 
                required 
              />
            </div>
          </div>

          <div className="flex items-center justify-end gap-4 pt-6 border-t border-slate-100">
            <button type="button" onClick={resetForm} className="btn btn-secondary px-8">Clear</button>
            <button type="submit" className="btn btn-primary px-12 py-3 flex items-center gap-2 shadow-lg shadow-primary-200">
              <Save className="w-5 h-5" /> Save Entry
            </button>
          </div>
        </form>
      </section>

      {/* BOTTOM SECTION: Table */}
      <section className="space-y-4">
        <h3 className="text-xl font-black text-slate-800 px-2 flex items-center gap-2">
          Recent Inbound Transactions
        </h3>
        {loading ? (
          <div className="flex justify-center py-20">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
          </div>
        ) : (
          <div className="card overflow-hidden">
            <Table headers={headers} data={data} />
            {stockInHistory.length === 0 && (
              <div className="text-center py-20 text-slate-400">
                No stock-in records found.
              </div>
            )}
          </div>
        )}
      </section>
    </div>
  );
}
