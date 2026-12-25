const express = require('express');
const router = express.Router();

const orderController = require('../controllers/orderController');
const { requireAuth } = require('../middleware/auth');

// كل مسارات الطلبات محمية بتسجيل الدخول
router.use(requireAuth);

// 1. صفحة طلباتي
router.get('/', orderController.getMyOrders);

// 2. عرض الفاتورة للطباعة (إنجليزي دائماً)
router.get('/:id/invoice', orderController.getOrderInvoice);

// 3. إلغاء طلب (إذا كان pending)
router.post('/:id/cancel', orderController.cancelOrder);

module.exports = router;