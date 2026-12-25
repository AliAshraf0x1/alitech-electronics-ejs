const express = require('express');
const multer = require('multer');
const path = require('path');
const fs = require('fs');
const crypto = require('crypto');
const router = express.Router();

const cartController = require('../controllers/cartController');
const { requireAuth } = require('../middleware/auth');

// ============================================
// 1. إعداد Multer لرفع إثبات التحويل (صورة فقط)
// ============================================
const paymentsDir = path.join(__dirname, '../../uploads/payments');
if (!fs.existsSync(paymentsDir)) {
    fs.mkdirSync(paymentsDir, { recursive: true });
}

const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, paymentsDir);
    },
    filename: (req, file, cb) => {
        const ext = path.extname(file.originalname).toLowerCase();
        const safeExt = ['.jpg', '.jpeg', '.png', '.webp'].includes(ext) ? ext : '.png';
        const uniqueName = `${Date.now()}-${crypto.randomBytes(8).toString('hex')}${safeExt}`;
        cb(null, uniqueName);
    },
});

const uploadPaymentProof = multer({
    storage,
    limits: {
        fileSize: 5 * 1024 * 1024, // 5MB
    },
    fileFilter: (req, file, cb) => {
        const allowedMimeTypes = ['image/jpeg', 'image/png', 'image/webp'];
        if (!allowedMimeTypes.includes(file.mimetype)) {
            return cb(new Error('نوع الملف غير مسموح به. يرجى رفع صورة JPG أو PNG أو WEBP فقط.'));
        }
        cb(null, true);
    },
});

// ============================================
// 2. مسارات السلة وإتمام الطلب
// ============================================
router.get('/', cartController.getCart);
router.post('/add', cartController.addToCart);
router.post('/update', cartController.updateCartItem);
router.post('/coupon', cartController.applyCoupon);
router.post('/coupon/remove', cartController.removeCoupon);

// إتمام الطلب: يتطلب تسجيل دخول + رفع صورة اختيارية لإثبات التحويل
router.post(
    '/checkout',
    requireAuth,
    uploadPaymentProof.single('payment_proof'),
    cartController.postCheckout
);

module.exports = router;