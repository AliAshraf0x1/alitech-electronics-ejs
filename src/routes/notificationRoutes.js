const express=require('express'),router=express.Router(),nc=require('../controllers/notificationController'),{requireAuth}=require('../middleware/auth');
router.use(requireAuth);
router.get('/',nc.getNotificationsPage);
router.get('/unread-count',nc.getUnreadCountJson);
module.exports=router;