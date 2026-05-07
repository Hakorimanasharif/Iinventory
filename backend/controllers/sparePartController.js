import asyncHandler from 'express-async-handler';
import SparePart from '../models/SparePart.js';

// @desc    Get all spare parts
// @route   GET /api/spareparts
// @access  Private
const getSpareParts = asyncHandler(async (req, res) => {
  const parts = await SparePart.find({});
  res.json(parts);
});

// @desc    Get spare part by ID
// @route   GET /api/spareparts/:id
// @access  Private
const getSparePartById = asyncHandler(async (req, res) => {
  const part = await SparePart.findById(req.params.id);
  if (part) {
    res.json(part);
  } else {
    res.status(404);
    throw new Error('Part not found');
  }
});

// @desc    Create a spare part
// @route   POST /api/spareparts
// @access  Private/Admin
const createSparePart = asyncHandler(async (req, res) => {
  const { name, sku, category, price, stock, minStock, description } = req.body;

  const part = new SparePart({
    name,
    sku: sku || undefined,
    category,
    price,
    stock,
    minStock,
    description,
  });

  const createdPart = await part.save();
  res.status(201).json(createdPart);
});

// @desc    Update a spare part
// @route   PUT /api/spareparts/:id
// @access  Private/Admin
const updateSparePart = asyncHandler(async (req, res) => {
  const { name, sku, category, price, minStock, description } = req.body;

  const part = await SparePart.findById(req.params.id);

  if (part) {
    part.name = name || part.name;
    part.sku = sku || part.sku;
    part.category = category || part.category;
    part.price = price || part.price;
    part.minStock = minStock || part.minStock;
    part.description = description || part.description;

    const updatedPart = await part.save();
    res.json(updatedPart);
  } else {
    res.status(404);
    throw new Error('Part not found');
  }
});

// @desc    Delete a spare part
// @route   DELETE /api/spareparts/:id
// @access  Private/Admin
const deleteSparePart = asyncHandler(async (req, res) => {
  const part = await SparePart.findById(req.params.id);
  if (part) {
    await part.deleteOne();
    res.json({ message: 'Part removed' });
  } else {
    res.status(404);
    throw new Error('Part not found');
  }
});

export {
  getSpareParts,
  getSparePartById,
  createSparePart,
  updateSparePart,
  deleteSparePart,
};
