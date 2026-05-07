import { useState, useEffect } from 'react';
import { Plus, Trash2, Tag, Search, AlertCircle, X, ChevronRight } from 'lucide-react';
import { useProducts } from '../../hooks/useProducts';
import Alert from '../../components/Alert.jsx';

export default function Categories() {
  const { categories, createCategory, deleteCategory, fetchProducts, loading } = useProducts();
  const [showForm, setShowForm] = useState(false);
  const [newCatName, setNewCatName] = useState('');
  const [newCatDesc, setNewCatDesc] = useState('');
  const [status, setStatus] = useState({ type: '', message: '' });
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    fetchProducts();
  }, [fetchProducts]);

  const handleAddCategory = async (e) => {
    e.preventDefault();
    try {
      await createCategory({ name: newCatName, description: newCatDesc });
      setNewCatName('');
      setNewCatDesc('');
      setShowForm(false);
      setStatus({ type: 'success', message: 'Category added successfully!' });
    } catch (err) {
      setStatus({ type: 'error', message: err.response?.data?.message || 'Failed to add category' });
    }
  };

  const handleDeleteCategory = async (id) => {
    if (window.confirm('Are you sure? This will remove the category association for all parts in this group.')) {
      try {
        await deleteCategory(id);
        setStatus({ type: 'success', message: 'Category removed.' });
      } catch (err) {
        setStatus({ type: 'error', message: 'Failed to delete category.' });
      }
    }
  };

  const filteredCategories = categories.filter(c => 
    c.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-black text-slate-900 tracking-tight">Part Categories</h1>
          <p className="text-slate-500 mt-1">Manage and group your spare parts efficiently.</p>
        </div>
        <button 
          onClick={() => setShowForm(true)}
          className="btn btn-primary flex items-center gap-2 shadow-lg shadow-primary-200"
        >
          <Plus className="w-5 h-5" /> Add New Category
        </button>
      </div>

      {status.message && (
        <Alert variant={status.type} message={status.message} onClose={() => setStatus({ type: '', message: '' })} />
      )}

      {/* Modern Search Bar */}
      <div className="relative group max-w-2xl">
        <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-slate-400 group-focus-within:text-primary-500 transition-colors">
          <Search className="w-5 h-5" />
        </div>
        <input 
          type="text" 
          placeholder="Search categories..." 
          className="input pl-12 py-4 bg-white border-slate-100 shadow-sm focus:shadow-xl focus:shadow-primary-50 transition-all text-lg" 
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      {/* Categories Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        {filteredCategories.map(cat => (
          <div key={cat._id} className="group relative bg-white rounded-[2rem] p-8 border border-slate-100 shadow-sm hover:shadow-2xl hover:shadow-primary-100/50 hover:-translate-y-1 transition-all duration-300">
            <div className="flex justify-between items-start mb-6">
              <div className="p-3 bg-primary-50 text-primary-600 rounded-2xl group-hover:bg-primary-600 group-hover:text-white transition-colors duration-500">
                <Tag className="w-6 h-6" />
              </div>
              <button 
                onClick={() => handleDeleteCategory(cat._id)}
                className="p-2 text-slate-300 hover:text-red-500 hover:bg-red-50 rounded-xl transition-all opacity-0 group-hover:opacity-100"
              >
                <Trash2 className="w-5 h-5" />
              </button>
            </div>
            <h4 className="text-xl font-black text-slate-800 mb-2">{cat.name}</h4>
            <p className="text-slate-500 text-sm leading-relaxed mb-6">
              {cat.description || 'Manage parts within this group.'}
            </p>
            <div className="flex items-center text-primary-600 text-xs font-bold uppercase tracking-widest gap-2">
              View Parts <ChevronRight className="w-4 h-4" />
            </div>
          </div>
        ))}
      </div>

      {/* Add Form Modal */}
      {showForm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-300">
          <form className="bg-white rounded-[2.5rem] w-full max-w-lg shadow-2xl overflow-hidden" onSubmit={handleAddCategory}>
            <div className="px-8 py-6 bg-slate-50 border-b border-slate-100 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-primary-100 text-primary-600 rounded-lg">
                  <Plus className="w-5 h-5" />
                </div>
                <h3 className="text-xl font-black text-slate-800">New Category</h3>
              </div>
              <button type="button" onClick={() => setShowForm(false)} className="p-2 hover:bg-white rounded-full text-slate-400 hover:text-slate-600 transition-all">
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-8 space-y-6">
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-500 uppercase tracking-wider ml-1">Category Name</label>
                <input 
                  type="text" 
                  placeholder="e.g. Braking Systems" 
                  className="input py-3" 
                  value={newCatName}
                  onChange={(e) => setNewCatName(e.target.value)}
                  required 
                  autoFocus
                />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-500 uppercase tracking-wider ml-1">Description</label>
                <textarea 
                  placeholder="Explain what kind of parts fit this category..." 
                  className="input min-h-[120px] py-4" 
                  value={newCatDesc}
                  onChange={(e) => setNewCatDesc(e.target.value)}
                />
              </div>
            </div>
            <div className="px-8 py-6 bg-slate-50 border-t border-slate-100 flex justify-end gap-3">
              <button type="button" onClick={() => setShowForm(false)} className="btn btn-secondary px-6">Cancel</button>
              <button type="submit" className="btn btn-primary px-8 flex items-center gap-2 shadow-lg shadow-primary-200">
                <Plus className="w-4 h-4" /> Create Category
              </button>
            </div>
          </form>
        </div>
      )}

      {filteredCategories.length === 0 && !loading && (
        <div className="text-center py-32 bg-slate-50 rounded-[3rem] border-2 border-dashed border-slate-200">
          <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center mx-auto mb-6 shadow-sm">
            <AlertCircle className="w-10 h-10 text-slate-300" />
          </div>
          <h3 className="text-2xl font-black text-slate-800">No categories found</h3>
          <p className="text-slate-500 max-w-xs mx-auto mt-2">Try adjusting your search or add a new category to get started.</p>
        </div>
      )}
    </div>
  );
}
