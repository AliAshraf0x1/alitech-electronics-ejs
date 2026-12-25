const db = require('../config/db');

exports.getWishlistPage = async (req, res, next) => {
    try {
        const userId = req.session.user.id;
        const lang = res.locals.lang;
        const t = res.locals.t;

        const result = await db.query(
            `SELECT p.*, w.id AS wishlist_id
             FROM wishlist w
             JOIN products p ON w.product_id = p.id
             WHERE w.user_id = $1 AND p.is_active = TRUE
             ORDER BY w.id DESC`,
            [userId]
        );

        const products = result.rows.map((p) => {
            const basePrice = Number(p.base_price || 0);
            const discountPercent = Number(p.discount_percent || 0);
            const flashPrice = p.flash_sale_price !== null ? Number(p.flash_sale_price) : null;
            const flashEnds = p.flash_sale_ends_at ? new Date(p.flash_sale_ends_at) : null;
            const isFlash = flashPrice !== null && flashEnds && flashEnds > new Date();
            let finalPrice = basePrice;
            if (isFlash) finalPrice = flashPrice;
            else if (discountPercent > 0) finalPrice = Math.round((basePrice - basePrice * (discountPercent / 100)) * 100) / 100;

            let images = [];
            if (Array.isArray(p.images)) images = p.images;
            else if (typeof p.images === 'string') {
                try { images = JSON.parse(p.images) || []; } catch (_) { images = []; }
            }

            return {
                ...p,
                display_name: lang === 'en' ? (p.name_en || p.name_ar) : (p.name_ar || p.name_en),
                final_price: finalPrice,
                main_image: images[0] || '/images/logo.png',
                in_stock: Number(p.stock_quantity || 0) > 0,
            };
        });

        return res.render('wishlist', {
            pageTitle: t.nav.wishlist,
            products,
        });
    } catch (err) {
        return next(err);
    }
};

exports.toggleWishlist = async (req, res, next) => {
    const lang = res.locals.lang;
    try {
        const productId = parseInt(req.body.product_id, 10);
        const userId = req.session.user.id;

        if (isNaN(productId)) {
            return res.redirect(req.get('referer') || '/products');
        }

        const existing = await db.query(
            'SELECT id FROM wishlist WHERE user_id = $1 AND product_id = $2',
            [userId, productId]
        );

        if (existing.rows.length > 0) {
            await db.query('DELETE FROM wishlist WHERE user_id = $1 AND product_id = $2', [userId, productId]);
            req.flash('success_msg', lang === 'ar' ? 'تمت الإزالة من المفضلة.' : 'Removed from wishlist.');
        } else {
            await db.query('INSERT INTO wishlist (user_id, product_id) VALUES ($1, $2) ON CONFLICT DO NOTHING', [userId, productId]);
            req.flash('success_msg', lang === 'ar' ? 'تمت الإضافة إلى المفضلة.' : 'Added to wishlist.');
        }

        return res.redirect(req.get('referer') || '/wishlist');
    } catch (err) {
        return next(err);
    }
};

exports.removeFromWishlist = async (req, res, next) => {
    const lang = res.locals.lang;
    try {
        const productId = parseInt(req.params.id, 10);
        await db.query('DELETE FROM wishlist WHERE user_id = $1 AND product_id = $2', [req.session.user.id, productId]);
        req.flash('success_msg', lang === 'ar' ? 'تمت الإزالة من المفضلة.' : 'Removed from wishlist.');
        return res.redirect('/wishlist');
    } catch (err) {
        return next(err);
    }
};