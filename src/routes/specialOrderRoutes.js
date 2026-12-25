const express=require('express'),router=express.Router(),c=require('../controllers/specialOrderController'),{requireAuth}=require('../middleware/auth');
router.use(requireAuth);
router.get('/',c.getSpecialOrderPage);
router.post('/',c.createSpecialOrder);
module.exports=router;