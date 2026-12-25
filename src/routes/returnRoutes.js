const express = require('express');
const router = express.Router();
const returnController = require('../controllers/returnController');
const { requireAuth } = require('../middleware/auth');

router.use(requireAuth);

router.get('/', returnController.getReturnsPage);
router.post('/', returnController.createReturn);

module.exports = router;