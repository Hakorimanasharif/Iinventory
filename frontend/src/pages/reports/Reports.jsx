import { useState, useEffect } from 'react';
import { Download, Calendar, BarChart3, TrendingUp, AlertTriangle, FileText, Package } from 'lucide-react';
import Table from '../../components/Table.jsx';
import { useProducts } from '../../hooks/useProducts';
import { formatCurrency } from '../../utils/formatCurrency';

export default function Reports() {
  const { getReport } = useProducts();
  const [reportData, setReportData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);

  const fetchReport = async (date) => {
    setLoading(true);
    try {
      const data = await getReport(date);
      setReportData(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchReport(selectedDate);
  }, [selectedDate]);

  const handlePrint = () => {
    window.print();
  };

  if (loading && !reportData) return (
    <div className="flex justify-center py-20">
      <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
    </div>
  );

  // Columns for Daily StockOut Report
  const stockOutHeaders = ['Spare Part', 'Qty', 'Unit Price', 'Total Price', 'Date'];
  const stockOutData = reportData?.dailyStockOut?.map(item => ({
    part: <span className="font-bold text-slate-800">{item.part?.name}</span>,
    quantity: <span className="text-red-600 font-bold">-{item.quantity}</span>,
    unitPrice: formatCurrency(item.unitPrice || 0),
    totalPrice: <span className="font-black">{formatCurrency(item.totalPrice || 0)}</span>,
    date: new Date(item.date).toLocaleDateString()
  })) || [];

  // Columns for Daily Stock Status Report
  const statusHeaders = ['Spare Part Name', 'Stored Qty', 'StockOut Qty', 'Remaining'];
  const statusData = reportData?.stockStatus?.map(item => ({
    name: (
      <div>
        <p className="font-bold text-slate-800">{item.name}</p>
        <p className="text-[10px] text-slate-400 font-mono">{item.sku}</p>
      </div>
    ),
    stored: <span className="text-emerald-600 font-bold">{item.totalIn}</span>,
    out: <span className="text-red-600 font-bold">{item.totalOut}</span>,
    remaining: (
      <span className={`px-3 py-1 rounded-full text-xs font-black ${item.remaining <= item.minStock ? 'bg-red-100 text-red-600' : 'bg-slate-100 text-slate-600'}`}>
        {item.remaining}
      </span>
    )
  })) || [];

  return (
    <div className="space-y-10 animate-in fade-in slide-in-from-bottom-4 duration-500 print:p-0">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 print:hidden">
        <div>
          <h1 className="text-3xl font-black text-slate-900 tracking-tight">System Reports</h1>
          <p className="text-slate-500 mt-1">Daily transaction logs and real-time inventory status.</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="relative">
            <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input 
              type="date" 
              value={selectedDate}
              onChange={(e) => setSelectedDate(e.target.value)}
              className="input pl-10 py-2 text-sm" 
            />
          </div>
          <button 
            onClick={handlePrint}
            className="btn btn-primary flex items-center gap-2"
          >
            <Download className="w-5 h-5" /> Generate PDF
          </button>
        </div>
      </div>

      {/* Print Only Header */}
      <div className="hidden print:block border-b-2 border-slate-900 pb-4 mb-8">
        <h1 className="text-4xl font-black text-slate-900">Inventory Status Report</h1>
        <div className="flex justify-between items-end mt-4">
          <p className="text-slate-500 font-bold uppercase tracking-widest text-xs">
            Report Date: {new Date(selectedDate).toLocaleDateString()}
          </p>
          <p className="text-slate-500 text-xs">Generated on: {new Date().toLocaleString()}</p>
        </div>
      </div>

      {/* Summary Cards - Hidden in Print as per prev req, but nice for UI */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 print:hidden">
        <div className="card p-6 bg-gradient-to-br from-primary-600 to-primary-700 text-white border-none">
          <BarChart3 className="w-6 h-6 mb-4 opacity-50" />
          <p className="text-primary-100 text-sm font-medium">Daily Out-flow</p>
          <h3 className="text-3xl font-black mt-1">
            {formatCurrency(reportData?.dailyStockOut?.reduce((sum, item) => sum + (item.totalPrice || 0), 0) || 0)}
          </h3>
        </div>
        <div className="card p-6">
          <TrendingUp className="w-6 h-6 mb-4 text-emerald-500" />
          <p className="text-slate-500 text-sm font-medium">Parts Tracked</p>
          <h3 className="text-3xl font-black text-slate-900 mt-1">{reportData?.summary?.totalParts || 0}</h3>
        </div>
        <div className="card p-6">
          <AlertTriangle className={`w-6 h-6 mb-4 ${reportData?.summary?.lowStock > 0 ? 'text-red-500 animate-pulse' : 'text-slate-300'}`} />
          <p className="text-slate-500 text-sm font-medium">Low Stock Alerts</p>
          <h3 className="text-3xl font-black text-slate-900 mt-1">{reportData?.summary?.lowStock || 0}</h3>
        </div>
      </div>

      {/* 6.1 Daily StockOut Report */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 px-2">
          <FileText className="w-5 h-5 text-primary-600" />
          <h2 className="text-xl font-black text-slate-800 uppercase tracking-tight">6.1 Daily StockOut Report</h2>
        </div>
        <div className="card overflow-hidden">
          <Table headers={stockOutHeaders} data={stockOutData} />
          {stockOutData.length === 0 && (
            <div className="text-center py-10 text-slate-400 text-sm italic">
              No stock-out transactions recorded for this date.
            </div>
          )}
        </div>
      </section>

      {/* 6.2 Daily Stock Status Report */}
      <section className="space-y-4 pt-4 border-t border-slate-100">
        <div className="flex items-center gap-2 px-2">
          <Package className="w-5 h-5 text-primary-600" />
          <h2 className="text-xl font-black text-slate-800 uppercase tracking-tight">6.2 Daily Stock Status Report</h2>
        </div>
        <div className="card overflow-hidden">
          <Table headers={statusHeaders} data={statusData} />
        </div>
      </section>
    </div>
  );
}
