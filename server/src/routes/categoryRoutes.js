import { Router } from 'express';
import * as controller from '../controllers/categoryController.js';
import { validateId, validateCategory } from '../middleware/validateCategory.js';

const router = Router();

router.get('/', controller.list);
router.post('/', validateCategory, controller.create);
router.get('/:id', validateId, controller.getOne);
router.put('/:id', validateId, validateCategory, controller.update);
router.delete('/:id', validateId, controller.remove);
router.get('/:id/expenses', validateId, controller.listExpenses);

export default router;
