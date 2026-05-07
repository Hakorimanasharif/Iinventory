import { useEffect, useState } from 'react';
import { UserPlus, Search, Shield, Mail, Trash2 } from 'lucide-react';
import Table from '../../components/Table.jsx';
import api from '../../api/axios';

export default function Users() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const { data } = await api.get('/users');
        setUsers(data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchUsers();
  }, []);

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to remove this user?')) {
      try {
        await api.delete(`/users/${id}`);
        setUsers(users.filter(u => u._id !== id));
      } catch (err) {
        alert('Failed to delete user');
      }
    }
  };

  const headers = ['Name', 'Role', 'Email', 'Status', 'Actions'];
  
  const data = users.map(user => ({
    name: <div className="font-bold text-slate-800">{user.name}</div>,
    role: (
      <div className="flex items-center gap-2">
        <Shield className={`w-4 h-4 ${user.role === 'Admin' ? 'text-primary-600' : 'text-slate-400'}`} />
        <span className="text-sm font-medium">{user.role}</span>
      </div>
    ),
    email: (
      <div className="flex items-center gap-2 text-slate-500">
        <Mail className="w-4 h-4" />
        <span className="text-sm">{user.email}</span>
      </div>
    ),
    status: (
      <span className="px-2 py-1 bg-emerald-50 text-emerald-600 text-[10px] font-bold rounded-full uppercase tracking-wider">
        Active
      </span>
    ),
    actions: (
      <button 
        onClick={() => handleDelete(user._id)}
        className="p-2 hover:bg-red-50 rounded-lg text-red-500 transition-colors"
      >
        <Trash2 className="w-4 h-4" />
      </button>
    )
  }));

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-black text-slate-900 tracking-tight">User Management</h1>
          <p className="text-slate-500 mt-1">Control access and manage team roles.</p>
        </div>
        <button className="btn btn-primary flex items-center gap-2">
          <UserPlus className="w-5 h-5" /> Add New User
        </button>
      </div>

      <div className="relative max-w-md">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
        <input type="text" placeholder="Search by name or email..." className="input pl-10" />
      </div>

      {loading ? (
        <div className="flex justify-center py-20">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
        </div>
      ) : (
        <Table headers={headers} data={data} />
      )}
    </div>
  );
}
