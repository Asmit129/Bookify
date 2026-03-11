import express from 'express';
import {
  createOrder,
  getOrder,
  getAllOrders,
  updateOrderStatus,
  getOrderByNumber,
} from '../controllers/orderController.js';

const router = express.Router();

// Public routes
router.post('/', createOrder);
router.get('/:id', getOrder);
router.get('/order-number/:orderNumber', getOrderByNumber);

// Admin routes
router.get('/', getAllOrders);
router.put('/:id/status', updateOrderStatus);

export default router;
