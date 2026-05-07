import { useState } from 'react';
import { Save, User, Bell, Shield, Database, Globe } from 'lucide-react';
import { useAuth } from '../../hooks/useAuth';
import api from '../../api/axios';
import Alert from '../../components/Alert.jsx';

export default function Settings() {
  const { user } = useAuth();
  
  // Profile State
  const [name, setName] = useState(user?.name || '');
  const [email, setEmail] = useState(user?.email || '');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  
  const [status, setStatus] = useState({ type: '', message: '' });

  const handleUpdate = async (e) => {
    e.preventDefault();
    if (password && password !== confirmPassword) {
      return setStatus({ type: 'error', message: 'Passwords do not match' });
    }

    try {
      await api.put('/users/profile', { name, email, password });
      setStatus({ type: 'success', message: 'Profile updated successfully!' });
    } catch (err) {
      setStatus({ type: 'error', message: err.response?.data?.message || 'Failed to update profile' });
    }
  };

  return (
    <div className="max-w-4xl space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div>
        <h1 className="text-3xl font-black text-slate-900 tracking-tight">Settings</h1>
        <p className="text-slate-500 mt-1">Global configuration and account management.</p>
      </div>

      <div className="flex flex-col md:flex-row gap-8">
        <aside className="w-full md:w-64 space-y-1">
          <button className="flex items-center gap-3 w-full px-4 py-3 bg-primary-50 text-primary-600 rounded-xl font-bold">
            <User className="w-5 h-5" /> Profile
          </button>
          <button className="flex items-center gap-3 w-full px-4 py-3 text-slate-600 hover:bg-slate-100 rounded-xl font-medium transition-colors">
            <Bell className="w-5 h-5" /> Notifications
          </button>
          <button className="flex items-center gap-3 w-full px-4 py-3 text-slate-600 hover:bg-slate-100 rounded-xl font-medium transition-colors">
            <Shield className="w-5 h-5" /> Security
          </button>
          <button className="flex items-center gap-3 w-full px-4 py-3 text-slate-600 hover:bg-slate-100 rounded-xl font-medium transition-colors">
            <Database className="w-5 h-5" /> Backup
          </button>
          <button className="flex items-center gap-3 w-full px-4 py-3 text-slate-600 hover:bg-slate-100 rounded-xl font-medium transition-colors">
            <Globe className="w-5 h-5" /> Localization
          </button>
        </aside>

        <div className="flex-1 space-y-6">
          {status.message && (
            <Alert variant={status.type} message={status.message} onClose={() => setStatus({ type: '', message: '' })} />
          )}

          <form className="card" onSubmit={handleUpdate}>
            <div className="px-8 py-6 border-b border-slate-100">
              <h3 className="text-lg font-bold text-slate-800">General Information</h3>
            </div>
            <div className="p-8 space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Full Name</label>
                  <input type="text" value={name} onChange={(e) => setName(e.target.value)} className="input" />
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Email Address</label>
                  <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} className="input" />
                </div>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-4 border-t border-slate-100">
                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">New Password</label>
                  <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Leave blank to keep current" className="input" />
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Confirm New Password</label>
                  <input type="password" value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} className="input" />
                </div>
              </div>
            </div>
            <div className="px-8 py-4 bg-slate-50 flex justify-end gap-3 border-t border-slate-100 rounded-b-xl">
              <button type="submit" className="btn btn-primary px-8 flex items-center gap-2">
                <Save className="w-4 h-4" /> Save Changes
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
