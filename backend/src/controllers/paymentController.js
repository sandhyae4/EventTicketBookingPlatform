import { handlePaymentWebhook } from '../services/paymentWebhookService.js';

export const webhookHandler = async (req, res) => {
  try {
    const webhookData = req.body;
    
    await handlePaymentWebhook(webhookData);
    
    res.status(200).json({ received: true });
  } catch (error) {
    console.error('Webhook error:', error);
    res.status(500).json({ message: error.message });
  }
};

export const simulatePayment = async (req, res) => {
  try {
    const { bookingId, status } = req.body;
    
    const webhookData = {
      bookingId,
      status: status || 'completed',
      transactionId: `TXN${Date.now()}`,
      amount: req.body.amount,
      timestamp: new Date()
    };

    await handlePaymentWebhook(webhookData);
    
    res.json({ message: 'Payment simulated successfully', webhookData });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
