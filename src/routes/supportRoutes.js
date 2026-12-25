const express = require('express');
const multer = require('multer');
const path = require('path');
const fs = require('fs');
const crypto = require('crypto');
const router = express.Router();

const supportController = require('../controllers/supportController');
const { requireAuth } = require('../middleware/auth');

const supportDir = path.join(__dirname, '../../uploads/support');
if (!fs.existsSync(supportDir)) fs.mkdirSync(supportDir, { recursive: true });

const ALLOWED_MIME = new Set([
    'image/jpeg', 'image/png', 'image/webp', 'image/gif',
    'application/pdf', 'application/zip', 'application/x-zip-compressed',
    'application/x-rar-compressed', 'application/vnd.rar',
    'text/plain',
    'application/msword',
    'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
    'application/vnd.ms-excel',
    'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
]);

const BLOCKED_EXT = new Set(['.exe', '.bat', '.cmd', '.sh', '.js', '.html', '.htm', '.svg', '.php', '.msi', '.dll']);

const storage = multer.diskStorage({
    destination: (req, file, cb) => cb(null, supportDir),
    filename: (req, file, cb) => {
        const ext = path.extname(file.originalname).toLowerCase();
        const safeExt = BLOCKED_EXT.has(ext) ? '' : ext;
        const unique = `${Date.now()}-${crypto.randomBytes(6).toString('hex')}${safeExt}`;
        cb(null, unique);
    },
});

const uploadSupport = multer({
    storage,
    limits: { fileSize: 5 * 1024 * 1024 },
    fileFilter: (req, file, cb) => {
        const ext = path.extname(file.originalname).toLowerCase();
        if (BLOCKED_EXT.has(ext) || !ALLOWED_MIME.has(file.mimetype)) {
            return cb(new Error('نوع الملف غير مسموح به.'));
        }
        cb(null, true);
    },
});

router.use(requireAuth);

router.get('/', supportController.getSupportPage);
router.get('/messages-json', supportController.getMessagesJson);
router.post('/messages', uploadSupport.single('attachment'), supportController.sendUserMessage);
router.put('/messages/:id', supportController.editUserMessage);
router.delete('/messages/:id', supportController.deleteUserMessage);

module.exports = router;