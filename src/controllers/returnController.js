const db = require('../config/db');

exports.getReturnsPage = async (req, res, next) => {
    try {
        const userId = req.session.user.id;
        const t = res.locals.t;

        const [returnsRes, eligibleOrdersRes] = await Promise.all([
            db.query(
                `SELECT r.*, o.total_amount
                 FROM returns r
                 JOIN orders o ON r.order_id = o.id
                 WHERE r.user_id = $1
                 ORDER BY r.id DESC`,
                [userId]
            ),
            db.query(
                `SELECT o.id, o.total_amount, o.created_at
                 FROM orders o
                 WHERE o.user_id = $1
                   AND o.status = 'delivered'
                   AND NOT EXISTS (SELECT 1 FROM returns r WHERE r.order_id = o.id)
                 ORDER BY o.id DESC`,
                [userId]
            ),
        ]);

        return res.render('returns', {
            pageTitle: t.nav.returns,
            returns: returnsRes.rows.map((r) => ({
                ...r,
                total_amount: Number(r.total_amount || 0),
            })),
            eligibleOrders: eligibleOrdersRes.rows.map((o) => ({
                ...o,
                total_amount: Number(o.total_amount || 0),
            })),
        });
    } catch (err) {
        return next(err);
    }
};

exports.createReturn = async (req, res, next) => {
    const lang = res.locals.lang;
    const userId = req.session.user.id;

    try {
        const orderId = parseInt(req.body.order_id, 10);
        const reason = (req.body.reason || '').trim();

        if (isNaN(orderId) || reason.length < 5) {
            req.flash('error_msg', lang === 'ar' ? 'يرجى اختيار الطلب وكتابة سبب الاسترجاع بوضوح.' : 'Please select an order and write a clear reason.');
            return res.redirect('/returns');
        }

        const orderRes = await db.query(
            'SELECT id, status FROM orders WHERE id = $1 AND user_id = $2',
            [orderId, userId]
        );

        if (orderRes.rows.length === 0 || orderRes.rows[0].status !== 'delivered') {
            req.flash('error_msg', lang === 'ar' ? 'لا يمكن طلب استرجاع إلا للطلبات المستلمة.' : 'Return is only available for delivered orders.');
            return res.redirect('/returns');
        }

        const existing = await db.query('SELECT id FROM returns WHERE order_id = $1', [orderId]);
        if (existing.rows.length > 0) {
            req.flash('error_msg', lang === 'ar' ? 'يوجد طلب استرجاع بالفعل لهذا الطلب.' : 'A return request already exists for this order.');
            return res.redirect('/returns');
        }

        await db.query(
            'INSERT INTO returns (order_id, user_id, reason) VALUES ($1, $2, $3)',
            [orderId, userId, reason]
        );

        const adminRes = await db.query("SELECT id FROM users WHERE role = 'admin' LIMIT 1");
        if (adminRes.rows.length > 0) {
            await db.query(
                `INSERT INTO notifications (user_id, type, reference_id, message)
                 VALUES ($1, 'admin_new_return', $2, $3)`,
                [adminRes.rows[0].id, orderId, `طلب استرجاع جديد للطلب رقم #${orderId}`]
            );
        }

        req.flash('success_msg', lang === 'ar' ? 'تم إرسال طلب الاسترجاع بنجاح.' : 'Return request submitted successfully.');
        return res.redirect('/returns');
    } catch (err) {
        return next(err);
    }
};