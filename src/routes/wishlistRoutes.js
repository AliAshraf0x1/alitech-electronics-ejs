const express = require('express');
const router = express.Router();
const wishlistController = require('../controllers/wishlistController');
const { requireAuth } = require('../middleware/auth');

router.use(requireAuth);

router.get('/', wishlistController.getWishlistPage);
router.post('/toggle', wishlistController.toggleWishlist);
router.post('/remove/:id', wishlistController.removeFromWishlist);

module.exports = router;