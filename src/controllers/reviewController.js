const db = require('../config/db');

exports.addReview = async (req, res, next) => {
    const lang = res.locals.lang;
    try {
        const productId = parseInt(req.params.id, 10);
        const userId = req.session.user.id;
        const rating = parseInt(req.body.rating, 10);
        const comment = (req.body.comment || '').trim();

        if (isNaN(productId) || isNaN(rating) || rating < 1 || rating > 5) {
            req.flash('error_msg', lang === 'ar' ? 'التقييم يجب أن يكون من 1 إلى 5.' : 'Rating must be between 1 and 5.');
            return res.redirect(req.get('referer') || `/products/${productId}`);
        }

        await db.query(
            `INSERT INTO reviews (user_id, product_id, rating, comment)
             VALUES ($1, $2, $3, $4)
             ON CONFLICT (user_id, product_id)
             DO UPDATE SET rating = EXCLUDED.rating, comment = EXCLUDED.comment, created_at = NOW()`,
            [userId, productId, rating, comment || null]
        );

        req.flash('success_msg', lang === 'ar' ? 'تم إرسال تقييمك بنجاح.' : 'Review submitted successfully.');
        return res.redirect(`/products/${productId}`);
    } catch (err) {
        return next(err);
    }
};