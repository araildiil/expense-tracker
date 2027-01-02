import { Router } from 'express';
import { getRate } from '../controllers/rateController.js';

const router = Router();

router.get('/:currency', getRate);

export default router;
