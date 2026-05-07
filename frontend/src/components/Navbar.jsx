import { useState, useEffect } from 'react';
import { Bell, Search, User, Menu, ChevronDown, LogOut, Settings as SettingsIcon, AlertTriangle } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import { useProducts } from '../hooks/useProducts';

export default function Navbar({ onMenuClick }) {
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [isNotifOpen, setIsNotifOpen] = useState(false);
  const { user, logout } = useAuth();
  const { products } = useProducts();
  const [lowStockParts, setLowStockParts] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const low = products.filter(p => p.stock <= p.minStock);
    setLowStockParts(low);
  }, [products]);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <header className="sticky top-0 z-40 w-full bg-white border-b border-slate-200 shadow-sm print:hidden">
      <div className="flex items-center justify-between px-4 md:px-8 h-16">
        <div className="flex items-center gap-4">
          <button 
            onClick={onMenuClick}
            className="md:hidden p-2 hover:bg-slate-100 rounded-lg"
          >
            <Menu className="w-6 h-6 text-slate-600" />
          </button>
          <Link to="/" className="flex items-center gap-2">
            <div className="w-8 h-8 bg-primary-600 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold">I</span>
            </div>
            <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-primary-600 to-primary-800">
              InventoryPro
            </span>
          </Link>
        </div>

        <div className="hidden md:flex flex-1 max-w-md mx-8">
          <div className="relative w-full">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input 
              type="text" 
              placeholder="Search anything..." 
              className="w-full pl-10 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-full focus:ring-2 focus:ring-primary-500 focus:bg-white transition-all outline-none"
            />
          </div>
        </div>

        <div className="flex items-center gap-2 md:gap-4">
          {/* Notification Bell with Dropdown */}
          <div className="relative">
            <button 
              onClick={() => setIsNotifOpen(!isNotifOpen)}
              className="relative p-2 text-slate-600 hover:bg-slate-100 rounded-full transition-colors"
            >
              <Bell className="w-5 h-5" />
              {lowStockParts.length > 0 && (
                <span className="absolute top-1.5 right-1.5 w-2.5 h-2.5 bg-red-500 rounded-full border-2 border-white animate-pulse"></span>
              )}
            </button>

            {isNotifOpen && (
              <div className="absolute right-0 mt-2 w-80 bg-white border border-slate-200 rounded-2xl shadow-xl py-2 animate-in fade-in zoom-in duration-200 origin-top-right overflow-hidden">
                <div className="px-4 py-3 border-b border-slate-100 flex items-center justify-between">
                  <h4 className="text-xs font-black text-slate-400 uppercase tracking-widest">Notifications</h4>
                  <span className="text-[10px] font-bold bg-red-100 text-red-600 px-2 py-0.5 rounded-full">
                    {lowStockParts.length} Alerts
                  </span>
                </div>
                <div className="max-h-[300px] overflow-y-auto">
                  {lowStockParts.length > 0 ? (
                    lowStockParts.map(part => (
                      <Link 
                        key={part._id} 
                        to="/spareparts" 
                        onClick={() => setIsNotifOpen(false)}
                        className="flex items-start gap-3 px-4 py-3 hover:bg-slate-50 transition-colors border-b border-slate-50 last:border-0"
                      >
                        <div className="p-2 bg-red-50 text-red-500 rounded-lg shrink-0">
                          <AlertTriangle className="w-4 h-4" />
                        </div>
                        <div>
                          <p className="text-sm font-bold text-slate-800 leading-tight mb-1">{part.name}</p>
                          <p className="text-xs text-red-500 font-medium">Critical Stock: {part.stock} remaining</p>
                        </div>
                      </Link>
                    ))
                  ) : (
                    <div className="px-4 py-8 text-center">
                      <p className="text-sm text-slate-400 font-medium">No active alerts. All stock levels are good.</p>
                    </div>
                  )}
                </div>
                {lowStockParts.length > 0 && (
                  <Link 
                    to="/spareparts" 
                    onClick={() => setIsNotifOpen(false)}
                    className="block text-center py-2 text-[10px] font-black text-primary-600 hover:bg-primary-50 uppercase tracking-widest transition-colors"
                  >
                    View All Inventory
                  </Link>
                )}
              </div>
            )}
          </div>

          <div className="h-8 w-px bg-slate-200 mx-2"></div>
          
          <div className="relative">
            <button 
              onClick={() => setIsProfileOpen(!isProfileOpen)}
              className="flex items-center gap-2 p-1 pr-3 hover:bg-slate-100 rounded-full transition-all group"
            >
              <div className="w-8 h-8 bg-primary-50 rounded-full flex items-center justify-center border border-primary-100">
                <User className="w-5 h-5 text-primary-600" />
              </div>
              <span className="hidden sm:block text-sm font-bold text-slate-700">{user?.name || 'Admin'}</span>
              <ChevronDown className={`w-4 h-4 text-slate-400 transition-transform duration-200 ${isProfileOpen ? 'rotate-180' : ''}`} />
            </button>

            {/* Profile Dropdown Menu */}
            {isProfileOpen && (
              <div className="absolute right-0 mt-2 w-56 bg-white border border-slate-200 rounded-2xl shadow-xl py-2 animate-in fade-in zoom-in duration-200 origin-top-right overflow-hidden">
                <div className="px-4 py-3 border-b border-slate-100 mb-2 bg-slate-50/50">
                  <p className="text-sm font-bold text-slate-800">{user?.name || 'Admin User'}</p>
                  <p className="text-xs text-slate-500">{user?.email || 'admin@inventorypro.com'}</p>
                </div>
                <Link to="/settings" onClick={() => setIsProfileOpen(false)} className="flex items-center gap-3 px-4 py-2 text-sm text-slate-600 hover:bg-slate-50 hover:text-primary-600 transition-colors">
                  <SettingsIcon className="w-4 h-4" /> Account Settings
                </Link>
                <button 
                  onClick={handleLogout}
                  className="flex items-center gap-3 px-4 py-2 text-sm text-red-600 hover:bg-red-50 w-full text-left transition-colors"
                >
                  <LogOut className="w-4 h-4" /> Sign Out
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
