import { getAllPaymentMethods } from '../models/paymentMethodModel.js';

export async function getPaymentMethods(req, res) {
  const paymentMethods = await getAllPaymentMethods();
  return res.json(paymentMethods);
}
