const express=require('express'),router=express.Router(),pc=require('../controllers/productController'),rc=require('../controllers/reviewController'),{requireAuth}=require('../middleware/auth');
router.get('/',pc.getHomePage);
router.get('/products',pc.getProducts);
router.get('/products/:id',pc.getProductDetails);
router.post('/products/:id/reviews',requireAuth,rc.addReview);
router.post('/products/:id/notify-restock',requireAuth,pc.notifyRestock);
module.exports=router;