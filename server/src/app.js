import path from 'node:path';
import express from 'express';
import expenseRoutes from './routes/expenseRoutes.js';
import paymentMethodRoutes from './routes/paymentMethodRoutes.js';
import { logger } from './middleware/logger.js';
import { notFound, errorHandler } from './middleware/errorHandlers.js';
import categoryRoutes from './routes/categoryRoutes.js';
import rateRoutes from './routes/rateRoutes.js';


const app = express();
const clientPath = path.join(import.meta.dirname, '../../client');

app.use(logger);
app.use(express.json());
app.use(express.static(clientPath));

app.use('/api/expenses', expenseRoutes);
app.use('/api/payment-methods', paymentMethodRoutes);

app.use('/api/categories', categoryRoutes);
app.use('/api/rates', rateRoutes);

app.use(notFound);
app.use(errorHandler);

export default app;
