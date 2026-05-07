import { useEffect, useState } from 'react';
import { Package, TrendingUp, ArrowDownLeft, ArrowUpRight, AlertTriangle } from 'lucide-react';
import Chart from '../../components/Chart.jsx';
import Table from '../../components/Table.jsx';
import { useProducts } from '../../hooks/useProducts';

export default function Dashboard() {
  const { getReport } = useProducts();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const report = await getReport();
        setData(report);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [getReport]);

  if (loading) return (
    <div className="flex justify-center py-20">
      <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
    </div>
  );

  const stats = [
    { label: 'Total Spare Parts', value: data?.totalParts || 0, change: '+0%', icon: Package, color: 'text-blue-600', bg: 'bg-blue-50' },
    { label: 'Inventory Value', value: `$${data?.summary?.totalValue?.toLocaleString() || 0}`, change: '+0%', icon: ArrowDownLeft, color: 'text-emerald-600', bg: 'bg-emerald-50' },
    { label: 'Monthly Out-flow', value: data?.recentStockOut?.length || 0, change: '+0%', icon: ArrowUpRight, color: 'text-amber-600', bg: 'bg-amber-50' },
    { label: 'Low Stock Alerts', value: data?.summary?.lowStock || 0, change: data?.summary?.lowStock > 0 ? `+${data.summary.lowStock}` : '0', icon: AlertTriangle, color: 'text-red-600', bg: 'bg-red-50' },
  ];

  const recentActivities = [
    ...(data?.dailyStockOut || []).map(item => ({
      part: item.part?.name,
      type: 'Stock Out',
      quantity: `-${item.quantity}`,
      date: new Date(item.date).toLocaleDateString(),
      status: 'Completed'
    })),
  ].sort((a, b) => new Date(b.date) - new Date(a.date)).slice(0, 5);

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div>
        <h1 className="text-3xl font-black text-slate-900 tracking-tight">Overview</h1>
        <p className="text-slate-500 mt-1">Welcome back! Here's a real-time snapshot of your inventory.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, i) => (
          <div key={i} className="card p-6 flex items-start justify-between">
            <div>
              <p className="text-sm font-medium text-slate-500 mb-1">{stat.label}</p>
              <h3 className="text-2xl font-bold text-slate-900">{stat.value}</h3>
              <span className={`text-xs font-bold ${stat.change.startsWith('+') ? 'text-emerald-500' : 'text-slate-400'}`}>
                {stat.change} <span className="text-slate-400 font-normal">vs last month</span>
              </span>
            </div>
            <div className={`p-3 rounded-xl ${stat.bg}`}>
              <stat.icon className={`w-6 h-6 ${stat.color}`} />
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          <Chart title="Inventory Movements" />
        </div>
        <div>
          <div className="card h-full">
            <div className="px-6 py-4 border-b border-slate-100">
              <h3 className="font-bold text-slate-800">Low Stock Warning</h3>
            </div>
            <div className="p-6 space-y-4">
              {data?.summary?.lowStock > 0 ? (
                <div className="flex items-center gap-4 p-3 bg-red-50 rounded-lg border border-red-100">
                  <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center shadow-sm">
                    <AlertTriangle className="w-5 h-5 text-red-500" />
                  </div>
                  <div className="flex-1">
                    <h4 className="text-sm font-bold text-slate-800">Critical Stock Level</h4>
                    <p className="text-xs text-red-600 font-medium">{data.summary.lowStock} items need attention</p>
                  </div>
                </div>
              ) : (
                <p className="text-sm text-slate-500 text-center py-4">All stock levels are healthy.</p>
              )}
            </div>
          </div>
        </div>
      </div>

      <div>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-bold text-slate-800">Recent Activity</h2>
          <button className="text-sm font-bold text-primary-600 hover:text-primary-700">View All Transactions</button>
        </div>
        <Table 
          headers={['Spare Part', 'Type', 'Quantity', 'Date', 'Status']}
          data={recentActivities}
        />
      </div>
    </div>
  );
}
