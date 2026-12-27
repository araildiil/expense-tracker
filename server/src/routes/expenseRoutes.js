import { Router } from 'express';
import {
  getExpenses,
  getExpenseById,
  createExpense,
  editExpense,
  removeExpense,
} from '../controllers/expenseController.js';
import { validateId } from '../middleware/validateId.js';
import { validateExpense } from '../middleware/validateExpense.js';

const router = Router();

router.get('/', getExpenses);
router.get('/:id', validateId, getExpenseById);
router.post('/', validateExpense, createExpense);
router.put('/:id', validateId, validateExpense, editExpense);
router.delete('/:id', validateId, removeExpense);

export default router;
