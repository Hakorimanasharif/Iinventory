import { useState, useEffect } from 'react';
import { ArrowLeft, Save } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { useProducts } from '../../hooks/useProducts';

export default function AddSparePart() {
  const navigate = useNavigate();
  const { createProduct, categories, fetchProducts } = useProducts();
  const [formData, setFormData] = useState({
    name: '',
    category: '',
    sku: '',
    stock: 0,
    price: 0,
    minStock: 5,
    description: ''
  });

  useEffect(() => {
    fetchProducts();
  }, [fetchProducts]);

  useEffect(() => {
    if (categories.length > 0 && !formData.category) {
      setFormData(prev => ({ ...prev, category: categories[0].name }));
    }
  }, [categories, formData.category]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await createProduct(formData);
      navigate('/spareparts');
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to create part');
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  return (
    <div className="max-w-3xl mx-auto space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex items-center gap-4">
        <Link to="/spareparts" className="p-2 hover:bg-slate-100 rounded-full transition-colors text-slate-600">
          <ArrowLeft className="w-5 h-5" />
        </Link>
        <div>
          <h1 className="text-2xl font-black text-slate-900 tracking-tight">Add New Spare Part</h1>
          <p className="text-slate-500 text-sm">Create a new entry in your inventory system.</p>
        </div>
      </div>

      <form className="space-y-6" onSubmit={handleSubmit}>
        <div className="card p-6 md:p-8 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-sm font-semibold text-slate-700">Part Name</label>
              <input 
                name="name"
                value={formData.name}
                onChange={handleChange}
                type="text" 
                placeholder="e.g. Brake Pad Set" 
                className="input" 
                required 
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-semibold text-slate-700">Category</label>
              <select 
                name="category"
                value={formData.category}
                onChange={handleChange}
                className="input appearance-none"
                required
              >
                {categories.map(cat => (
                  <option key={cat._id} value={cat.name}>{cat.name}</option>
                ))}
                {categories.length === 0 && <option value="">No categories available</option>}
              </select>
            </div>
            <div className="space-y-2">
              <label className="text-sm font-semibold text-slate-700">Initial Stock</label>
              <input 
                name="stock"
                value={formData.stock}
                onChange={handleChange}
                type="number" 
                placeholder="0" 
                className="input" 
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-semibold text-slate-700">Unit Price (RWF)</label>
              <input 
                name="price"
                value={formData.price}
                onChange={handleChange}
                type="number" 
                placeholder="0" 
                className="input" 
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-semibold text-slate-700">Minimum Stock Level</label>
              <input 
                name="minStock"
                value={formData.minStock}
                onChange={handleChange}
                type="number" 
                placeholder="10" 
                className="input" 
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-semibold text-slate-700">Description</label>
            <textarea 
              name="description"
              value={formData.description}
              onChange={handleChange}
              placeholder="Part details, compatibility, etc." 
              className="input min-h-[120px] py-3"
            ></textarea>
          </div>
        </div>

        <div className="flex items-center justify-end gap-3">
          <button 
            type="button" 
            onClick={() => navigate('/spareparts')}
            className="btn btn-secondary px-8"
          >
            Cancel
          </button>
          <button type="submit" className="btn btn-primary px-8 flex items-center gap-2">
            <Save className="w-4 h-4" /> Save Part
          </button>
        </div>
      </form>
    </div>
  );
}
