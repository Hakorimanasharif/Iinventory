import { useState, useEffect } from 'react';
import { ArrowUpRight, Save, Trash2, Edit, X, ShoppingCart, Package, User, Calendar, Hash, DollarSign } from 'lucide-react';
import Table from '../../components/Table.jsx';
import { useProducts } from '../../hooks/useProducts';
import Alert from '../../components/Alert.jsx';
import { formatCurrency } from '../../utils/formatCurrency';

export default function StockOut() {
  const { products, stockOutHistory, fetchProducts, addStockOut, deleteStockOut, updateStockOut, loading } = useProducts();
  const [isEditing, setIsEditing] = useState(null);
  const [status, setStatus] = useState({ type: '', message: '' });
  
  const [formData, setFormData] = useState({
    part: '',
    customer: 'Standard Customer',
    quantity: '',
    unitPrice: '',
    totalPrice: 0,
    date: new Date().toISOString().split('T')[0],
    notes: ''
  });

  useEffect(() => {
    fetchProducts();
  }, [fetchProducts]);

  useEffect(() => {
    if (products.length > 0 && !formData.part) {
      const firstPart = products[0];
      setFormData(prev => ({ 
        ...prev, 
        part: firstPart._id,
        unitPrice: firstPart.price
      }));
    }
  }, [products, formData.part]);

  // Auto-calculate total price
  useEffect(() => {
    const qty = parseFloat(formData.quantity) || 0;
    const price = parseFloat(formData.unitPrice) || 0;
    setFormData(prev => ({ ...prev, totalPrice: qty * price }));
  }, [formData.quantity, formData.unitPrice]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (isEditing) {
        await updateStockOut(isEditing, formData);
        setStatus({ type: 'success', message: 'Stock-out record updated!' });
        setIsEditing(null);
      } else {
        await addStockOut(formData);
        setStatus({ type: 'success', message: 'New stock-out recorded!' });
      }
      resetForm();
    } catch (err) {
      setStatus({ type: 'error', message: err.response?.data?.message || 'Operation failed' });
    }
  };

  const resetForm = () => {
    const firstPart = products[0];
    setFormData({
      part: firstPart?._id || '',
      customer: 'Standard Customer',
      quantity: '',
      unitPrice: firstPart?.price || '',
      totalPrice: 0,
      date: new Date().toISOString().split('T')[0],
      notes: ''
    });
  };

  const handleEdit = (item) => {
    setFormData({
      part: item.part?._id,
      customer: item.customer,
      quantity: item.quantity,
      unitPrice: item.unitPrice,
      totalPrice: item.totalPrice,
      date: new Date(item.date).toISOString().split('T')[0],
      notes: item.notes || ''
    });
    setIsEditing(item._id);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure? This will delete the record and revert stock levels.')) {
      try {
        await deleteStockOut(id);
        setStatus({ type: 'success', message: 'Record deleted successfully.' });
      } catch (err) {
        setStatus({ type: 'error', message: 'Delete failed.' });
      }
    }
  };

  const handlePartChange = (e) => {
    const partId = e.target.value;
    const selectedPart = products.find(p => p._id === partId);
    setFormData(prev => ({ 
      ...prev, 
      part: partId,
      unitPrice: selectedPart?.price || 0
    }));
  };

  const headers = ['ID', 'Spare Part', 'Qty', 'Unit Price', 'Total Price', 'Date', 'Actions'];
  
  const data = stockOutHistory.map(item => ({
    id: <span className="text-xs font-mono text-slate-400">{item._id.slice(-6).toUpperCase()}</span>,
    part: <span className="font-bold text-slate-800">{item.part?.name}</span>,
    quantity: <span className="text-red-600 font-bold">-{item.quantity}</span>,
    unitPrice: formatCurrency(item.unitPrice || 0),
    totalPrice: <span className="font-black text-slate-900">{formatCurrency(item.totalPrice || 0)}</span>,
    date: new Date(item.date).toLocaleDateString(),
    actions: (
      <div className="flex items-center gap-2">
        <button onClick={() => handleEdit(item)} className="p-2 text-primary-600 hover:bg-primary-50 rounded-lg transition-all">
          <Edit className="w-4 h-4" />
        </button>
        <button onClick={() => handleDelete(item._id)} className="p-2 text-red-500 hover:bg-red-50 rounded-lg transition-all">
          <Trash2 className="w-4 h-4" />
        </button>
      </div>
    )
  }));

  return (
    <div className="space-y-10 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div>
        <h1 className="text-3xl font-black text-slate-900 tracking-tight">Stock Out Management</h1>
        <p className="text-slate-500 mt-1">Record sales and manage outgoing inventory with full CRUD control.</p>
      </div>

      {status.message && (
        <Alert variant={status.type} message={status.message} onClose={() => setStatus({ type: '', message: '' })} />
      )}

      {/* Top Section: Add/Edit Form */}
      <section className="card overflow-hidden border-2 border-primary-100 shadow-xl shadow-primary-50/50">
        <div className="px-8 py-4 bg-primary-600 text-white flex items-center justify-between">
          <h3 className="font-bold flex items-center gap-2">
            <ShoppingCart className="w-5 h-5" />
            {isEditing ? 'Edit Stock Out Record' : 'Record New Stock Out'}
          </h3>
          {isEditing && (
            <button onClick={() => { setIsEditing(null); resetForm(); }} className="text-xs bg-white/20 hover:bg-white/30 px-3 py-1 rounded-full font-bold">
              Cancel Edit
            </button>
          )}
        </div>
        <form className="p-8 space-y-6" onSubmit={handleSubmit}>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Spare Part</label>
              <select 
                value={formData.part} onChange={handlePartChange}
                className="input" required disabled={!!isEditing}
              >
                {products.map(p => <option key={p._id} value={p._id}>{p.name} (In Stock: {p.stock})</option>)}
              </select>
            </div>
            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Quantity</label>
              <input 
                type="number" value={formData.quantity} onChange={(e) => setFormData({...formData, quantity: e.target.value})}
                className="input" required min="1" disabled={!!isEditing}
              />
            </div>
            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Unit Price (RWF)</label>
              <input 
                type="number" value={formData.unitPrice} onChange={(e) => setFormData({...formData, unitPrice: e.target.value})}
                className="input" required 
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-4 border-t border-slate-100">
            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Total Price (Auto)</label>
              <div className="input bg-slate-50 flex items-center font-bold text-primary-700">
                {formatCurrency(formData.totalPrice)}
              </div>
            </div>
            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Stock Out Date</label>
              <input 
                type="date" value={formData.date} onChange={(e) => setFormData({...formData, date: e.target.value})}
                className="input" required max={new Date().toISOString().split('T')[0]}
              />
            </div>
            <div className="flex items-end">
              <button type="submit" className="w-full btn btn-primary py-3 flex items-center justify-center gap-2">
                <Save className="w-5 h-5" /> {isEditing ? 'Update Record' : 'Save Record'}
              </button>
            </div>
          </div>
        </form>
      </section>

      {/* Bottom Section: Table */}
      <section className="space-y-4">
        <div className="flex items-center justify-between px-2">
          <h3 className="text-xl font-black text-slate-800">Existing Records</h3>
          <span className="text-xs font-bold bg-slate-100 text-slate-500 px-3 py-1 rounded-full uppercase">
            {stockOutHistory.length} total transactions
          </span>
        </div>
        
        {loading ? (
          <div className="flex justify-center py-20">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
          </div>
        ) : (
          <div className="card overflow-hidden">
            <Table headers={headers} data={data} />
            {stockOutHistory.length === 0 && (
              <div className="text-center py-20 text-slate-400 font-medium">
                No stock-out records found. Start by recording a new sale.
              </div>
            )}
          </div>
        )}
      </section>
    </div>
  );
}
