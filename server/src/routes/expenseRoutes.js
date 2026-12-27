import { Router } from 'express';
import { getExpenses, getExpenseById } from '../controllers/expenseController.js';
import { validateId } from '../middleware/validateId.js';

const router = Router();

router.get('/', getExpenses);
router.get('/:id', validateId, getExpenseById);

export default router;
