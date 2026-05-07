import asyncHandler from 'express-async-handler';
import StockIn from '../models/StockIn.js';
import calculateStock from '../utils/calculateStock.js';

const getStockIn = asyncHandler(async (req, res) => {
  const stockIn = await StockIn.find({}).populate('part').populate('receivedBy', 'name');
  res.json(stockIn);
});

const createStockIn = asyncHandler(async (req, res) => {
  const { part, quantity, supplier } = req.body;

  const stockIn = new StockIn({
    part,
    quantity,
    supplier,
    receivedBy: req.user._id,
  });

  const createdStockIn = await stockIn.save();
  await calculateStock(part);

  res.status(201).json(createdStockIn);
});

export { getStockIn, createStockIn };
