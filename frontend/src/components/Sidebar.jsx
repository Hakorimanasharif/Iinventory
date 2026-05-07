import { useState } from 'react';
import { Link, useLocation } from "react-router-dom";
import { 
  LayoutDashboard, 
  Package, 
  ArrowDownLeft, 
  ArrowUpRight, 
  BarChart3, 
  Users, 
  Settings, 
  LogOut,
  ChevronDown,
  Plus,
  Tag,
  Boxes
} from "lucide-react";

const menuItems = [
  { icon: LayoutDashboard, label: 'Dashboard', path: '/dashboard' },
  { 
    icon: Package, 
    label: 'Spare Parts', 
    path: '/spareparts',
    subItems: [
      { icon: Boxes, label: 'All Parts', path: '/spareparts' },
      { icon: Plus, label: 'Add New Part', path: '/spareparts/add' },
      { icon: Tag, label: 'Categories', path: '/spareparts/categories' },
    ]
  },
  { icon: ArrowDownLeft, label: 'Stock In', path: '/stockin' },
  { icon: ArrowUpRight, label: 'Stock Out', path: '/stockout' },
  { icon: BarChart3, label: 'Reports', path: '/reports' },
  { icon: Users, label: 'Users', path: '/users' },
  { icon: Settings, label: 'Settings', path: '/settings' },
];

export default function Sidebar({ onItemClick }) {
  const location = useLocation();
  const [openMenus, setOpenMenus] = useState(['Spare Parts']); // Default open

  const toggleMenu = (label) => {
    setOpenMenus(prev => 
      prev.includes(label) ? prev.filter(l => l !== label) : [...prev, label]
    );
  };

  const isActive = (path) => location.pathname === path;
  const isSubActive = (subItems) => subItems.some(item => location.pathname === item.path);

  return (
    <aside className="flex flex-col w-64 bg-white border-r border-slate-200 h-full">
      <div className="flex-1 py-6 space-y-1 overflow-y-auto">
        {menuItems.map((item) => {
          const hasSubItems = item.subItems && item.subItems.length > 0;
          const isOpen = openMenus.includes(item.label);
          const active = isActive(item.path) || (hasSubItems && isSubActive(item.subItems));

          return (
            <div key={item.label} className="px-3">
              {hasSubItems ? (
                <div className="space-y-1">
                  <button
                    onClick={() => toggleMenu(item.label)}
                    className={`w-full flex items-center justify-between px-4 py-3 rounded-xl transition-all group ${active ? 'bg-primary-50 text-primary-600' : 'text-slate-600 hover:bg-slate-50'}`}
                  >
                    <div className="flex items-center gap-3">
                      <item.icon className={`w-5 h-5 transition-transform ${active ? 'scale-110' : 'group-hover:scale-110'}`} />
                      <span className="font-bold text-sm">{item.label}</span>
                    </div>
                    <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`} />
                  </button>
                  
                  {isOpen && (
                    <div className="pl-9 space-y-1 animate-in slide-in-from-top-1 duration-200">
                      {item.subItems.map((sub) => (
                        <Link
                          key={sub.path}
                          to={sub.path}
                          onClick={onItemClick}
                          className={`flex items-center gap-3 px-4 py-2.5 rounded-lg text-xs font-bold transition-all ${isActive(sub.path) ? 'text-primary-600 bg-primary-50/50' : 'text-slate-500 hover:text-primary-600 hover:bg-slate-50'}`}
                        >
                          <sub.icon className="w-4 h-4" />
                          {sub.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ) : (
                <Link
                  to={item.path}
                  onClick={onItemClick}
                  className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all group ${isActive(item.path) ? 'bg-primary-50 text-primary-600' : 'text-slate-600 hover:bg-slate-50'}`}
                >
                  <item.icon className={`w-5 h-5 transition-transform ${isActive(item.path) ? 'scale-110' : 'group-hover:scale-110'}`} />
                  <span className="font-bold text-sm">{item.label}</span>
                </Link>
              )}
            </div>
          );
        })}
      </div>

      <div className="p-4 border-t border-slate-100">
        <div className="p-4 bg-slate-50 rounded-2xl">
          <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">System Status</p>
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></div>
            <span className="text-xs font-bold text-slate-700">All Systems Operational</span>
          </div>
        </div>
      </div>
    </aside>
  );
}
