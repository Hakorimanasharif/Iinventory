import asyncHandler from 'express-async-handler';
import SparePart from '../models/SparePart.js';
import StockIn from '../models/StockIn.js';
import StockOut from '../models/StockOut.js';

// @desc    Get detailed report data
// @route   GET /api/reports
// @access  Private/Admin
const getReportData = asyncHandler(async (req, res) => {
  const date = req.query.date || new Date().toISOString().split('T')[0];
  const startOfDay = new Date(date);
  startOfDay.setHours(0, 0, 0, 0);
  const endOfDay = new Date(date);
  endOfDay.setHours(23, 59, 59, 999);

  // 1. Daily StockOut Report (Today's Transactions)
  const dailyStockOut = await StockOut.find({
    date: { $gte: startOfDay, $lte: endOfDay }
  }).populate('part', 'name sku');

  // 2. Daily Stock Status Report (Cumulative)
  const allParts = await SparePart.find({});
  
  const stockStatus = await Promise.all(allParts.map(async (part) => {
    const totalInRecords = await StockIn.find({ part: part._id });
    const totalOutRecords = await StockOut.find({ part: part._id });

    const totalIn = totalInRecords.reduce((sum, rec) => sum + rec.quantity, 0);
    const totalOut = totalOutRecords.reduce((sum, rec) => sum + rec.quantity, 0);

    return {
      _id: part._id,
      name: part.name,
      sku: part.sku,
      totalIn,
      totalOut,
      remaining: totalIn - totalOut,
      minStock: part.minStock
    };
  }));

  // Summary stats for dashboard/top section
  const summary = {
    totalValue: allParts.reduce((sum, p) => sum + (p.price * p.stock), 0),
    totalParts: allParts.length,
    lowStock: stockStatus.filter(s => s.remaining <= s.minStock).length,
  };

  res.json({
    dailyStockOut,
    stockStatus,
    summary,
    date
  });
});

export { getReportData };
