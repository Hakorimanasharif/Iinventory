import asyncHandler from 'express-async-handler';
import StockOut from '../models/StockOut.js';
import SparePart from '../models/SparePart.js';

// @desc    Get all stock out records
// @route   GET /api/stockout
// @access  Private
const getStockOut = asyncHandler(async (req, res) => {
  const records = await StockOut.find({}).populate('part', 'name sku').populate('receivedBy', 'name');
  res.json(records);
});

// @desc    Create a stock out record
// @route   POST /api/stockout
// @access  Private
const createStockOut = asyncHandler(async (req, res) => {
  const { part, customer, quantity, unitPrice, totalPrice, date, notes } = req.body;

  const sparePart = await SparePart.findById(part);

  if (!sparePart) {
    res.status(404);
    throw new Error('Spare part not found');
  }

  if (sparePart.stock < quantity) {
    res.status(400);
    throw new Error('Insufficient stock available');
  }

  const record = await StockOut.create({
    part,
    customer,
    quantity,
    unitPrice,
    totalPrice,
    date,
    notes,
    receivedBy: req.user._id,
  });

  if (record) {
    // Update spare part stock
    sparePart.stock -= quantity;
    await sparePart.save();

    res.status(201).json(record);
  } else {
    res.status(400);
    throw new Error('Invalid record data');
  }
});

// @desc    Delete a stock out record
// @route   DELETE /api/stockout/:id
// @access  Private/Admin
const deleteStockOut = asyncHandler(async (req, res) => {
  const record = await StockOut.findById(req.params.id);

  if (record) {
    // Revert stock
    const sparePart = await SparePart.findById(record.part);
    if (sparePart) {
      sparePart.stock += record.quantity;
      await sparePart.save();
    }
    
    await record.deleteOne();
    res.json({ message: 'Record removed' });
  } else {
    res.status(404);
    throw new Error('Record not found');
  }
});

// @desc    Update a stock out record
// @route   PUT /api/stockout/:id
// @access  Private/Admin
const updateStockOut = asyncHandler(async (req, res) => {
  const { customer, notes, unitPrice, totalPrice } = req.body;
  const record = await StockOut.findById(req.params.id);

  if (record) {
    record.customer = customer || record.customer;
    record.notes = notes || record.notes;
    record.unitPrice = unitPrice || record.unitPrice;
    record.totalPrice = totalPrice || record.totalPrice;
    
    const updatedRecord = await record.save();
    res.json(updatedRecord);
  } else {
    res.status(404);
    throw new Error('Record not found');
  }
});

export { getStockOut, createStockOut, deleteStockOut, updateStockOut };
