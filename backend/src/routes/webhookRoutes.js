import express from 'express';
import { webhookHandler, simulatePayment } from '../controllers/paymentController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

router.post('/payment', webhookHandler);
router.post('/simulate-payment', protect, simulatePayment);

export default router;
