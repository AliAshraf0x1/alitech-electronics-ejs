const express = require('express');
const router = express.Router();
const profileController = require('../controllers/profileController');
const { requireAuth } = require('../middleware/auth');

router.use(requireAuth);

router.get('/', profileController.getProfilePage);
router.post('/update', profileController.updateProfile);
router.post('/password', profileController.changePassword);
router.post('/addresses', profileController.addAddress);
router.post('/addresses/:id/delete', profileController.deleteAddress);

module.exports = router;