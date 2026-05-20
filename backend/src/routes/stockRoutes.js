import { Router } from 'express';
import { createStock, deleteStock, getStock, getStocks, updateStock } from '../controllers/stockController.js';
import { adminOnly, protect } from '../middleware/auth.js';

const router = Router();
router.get('/', getStocks);
router.get('/:id', getStock);
router.post('/', protect, adminOnly, createStock);
router.put('/:id', protect, adminOnly, updateStock);
router.delete('/:id', protect, adminOnly, deleteStock);
export default router;
