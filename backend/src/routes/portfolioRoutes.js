import { Router } from 'express';
import { addPortfolioItem, deletePortfolioItem, getPortfolio, updatePortfolioItem } from '../controllers/portfolioController.js';
import { protect } from '../middleware/auth.js';

const router = Router();
router.use(protect);
router.get('/', getPortfolio);
router.post('/', addPortfolioItem);
router.put('/:id', updatePortfolioItem);
router.delete('/:id', deletePortfolioItem);
export default router;
