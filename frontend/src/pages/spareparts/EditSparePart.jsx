import { useState, useEffect } from 'react';
import { ArrowLeft, Save } from 'lucide-react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { useProducts } from '../../hooks/useProducts';
import api from '../../api/axios';

export default function EditSparePart() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { updateProduct, categories, fetchProducts } = useProducts();
  const [loading, setLoading] = useState(true);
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
    const fetchPart = async () => {
      try {
        const { data } = await api.get(`/spareparts/${id}`);
        setFormData(data);
      } catch (err) {
        alert('Failed to fetch part data');
        navigate('/spareparts');
      } finally {
        setLoading(false);
      }
    };
    fetchPart();
  }, [id, navigate]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await updateProduct(id, formData);
      navigate('/spareparts');
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to update part');
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  if (loading) return <div>Loading...</div>;

  return (
    <div className="max-w-3xl mx-auto space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex items-center gap-4">
        <Link to="/spareparts" className="p-2 hover:bg-slate-100 rounded-full transition-colors text-slate-600">
          <ArrowLeft className="w-5 h-5" />
        </Link>
        <div>
          <h1 className="text-2xl font-black text-slate-900 tracking-tight">Edit Spare Part</h1>
          <p className="text-slate-500 text-sm">Update inventory details for this item.</p>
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
              </select>
            </div>
            <div className="space-y-2">
              <label className="text-sm font-semibold text-slate-700">Part Number / SKU</label>
              <input 
                name="sku"
                value={formData.sku}
                onChange={handleChange}
                type="text" 
                className="input bg-slate-50 cursor-not-allowed" 
                disabled 
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-semibold text-slate-700">Stock Level</label>
              <input 
                name="stock"
                value={formData.stock}
                onChange={handleChange}
                type="number" 
                className="input" 
                disabled
              />
              <p className="text-[10px] text-slate-400">Stock is managed via Stock In/Out transactions.</p>
            </div>
            <div className="space-y-2">
              <label className="text-sm font-semibold text-slate-700">Unit Price (RWF)</label>
              <input 
                name="price"
                value={formData.price}
                onChange={handleChange}
                type="number" 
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
            <Save className="w-4 h-4" /> Update Part
          </button>
        </div>
      </form>
    </div>
  );
}
