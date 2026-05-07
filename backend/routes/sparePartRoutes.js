import express from 'express';
import {
  getSpareParts,
  getSparePartById,
  createSparePart,
  updateSparePart,
  deleteSparePart,
} from '../controllers/sparePartController.js';
import { protect, admin } from '../middleware/authMiddleware.js';

const router = express.Router();

router.route('/').get(protect, getSpareParts).post(protect, admin, createSparePart);
router
  .route('/:id')
  .get(protect, getSparePartById)
  .put(protect, admin, updateSparePart)
  .delete(protect, admin, deleteSparePart);

export default router;
