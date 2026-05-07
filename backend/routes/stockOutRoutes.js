import express from 'express';
import { getStockOut, createStockOut, updateStockOut, deleteStockOut } from '../controllers/stockOutController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

router.route('/').get(protect, getStockOut).post(protect, createStockOut);
router.route('/:id').put(protect, updateStockOut).delete(protect, deleteStockOut);

export default router;
