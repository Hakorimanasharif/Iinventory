import express from 'express';
import { getStockIn, createStockIn } from '../controllers/stockInController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

router.route('/').get(protect, getStockIn).post(protect, createStockIn);

export default router;
