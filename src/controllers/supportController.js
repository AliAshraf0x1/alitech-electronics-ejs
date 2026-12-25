const fs = require('fs');
const path = require('path');
const db = require('../config/db');

const safeUnlink = (urlPath) => {
    try {
        if (!urlPath || !urlPath.startsWith('/uploads/support/')) return;
        const full = path.join(__dirname, '../../uploads/support', path.basename(urlPath));
        if (fs.existsSync(full)) fs.unlinkSync(full);
    } catch (_) {}
};

exports.getSupportPage = async (req, res, next) => {
    try {
        const userId = req.session.user.id;
        const t = res.locals.t;

        const messagesRes = await db.query(
            'SELECT * FROM support_messages WHERE user_id = $1 ORDER BY id ASC LIMIT 200',
            [userId]
        );

        await db.query(
            "UPDATE support_messages SET is_read = TRUE WHERE user_id = $1 AND sender_role = 'admin' AND is_read = FALSE",
            [userId]
        );

        return res.render('support', {
            pageTitle: t.nav.support,
            messages: messagesRes.rows,
        });
    } catch (err) {
        return next(err);
    }
};

exports.sendUserMessage = async (req, res, next) => {
    const lang = res.locals.lang;
    const wantsJson = (req.headers.accept || '').includes('application/json');
    try {
        const userId = req.session.user.id;
        const messageText = (req.body.message_text || '').trim();
        const fileUrl = req.file ? `/uploads/support/${req.file.filename}` : null;
        const fileName = req.file ? req.file.originalname : null;
        const fileType = req.file ? req.file.mimetype : null;

        if (!messageText && !fileUrl) {
            if (wantsJson) return res.status(400).json({ ok: false, message: lang === 'ar' ? 'اكتب رسالة أو أرفق ملفاً.' : 'Write a message or attach a file.' });
            req.flash('error_msg', lang === 'ar' ? 'يرجى كتابة رسالة أو رفع ملف.' : 'Please write a message or attach a file.');
            return res.redirect('/support');
        }

        const inserted = await db.query(
            `INSERT INTO support_messages (user_id, sender_role, message_text, image_url, file_name, file_type, is_read)
             VALUES ($1, 'user', $2, $3, $4, $5, FALSE) RETURNING *`,
            [userId, messageText || null, fileUrl, fileName, fileType]
        );

        const adminRes = await db.query("SELECT id FROM users WHERE role = 'admin' LIMIT 1");
        if (adminRes.rows.length > 0) {
            const shortMsg = messageText ? messageText.slice(0, 60) : '(ملف مرفق)';
            await db.query(
                `INSERT INTO notifications (user_id, type, reference_id, message) VALUES ($1, 'admin_new_support', $2, $3)`,
                [adminRes.rows[0].id, userId, `رسالة دعم جديدة من ${req.session.user.name}: ${shortMsg}`]
            );
        }

        if (wantsJson) return res.json({ ok: true, message: inserted.rows[0] });
        return res.redirect('/support');
    } catch (err) {
        if (wantsJson) return res.status(500).json({ ok: false, message: 'Server error' });
        return next(err);
    }
};

exports.editUserMessage = async (req, res) => {
    const wantsJson = (req.headers.accept || '').includes('application/json');
    try {
        const msgId = parseInt(req.params.id, 10);
        const userId = req.session.user.id;
        const newText = (req.body.message_text || '').trim();
        if (!msgId || !newText) return res.status(400).json({ ok: false, message: 'Invalid data' });

        const updated = await db.query(
            `UPDATE support_messages
             SET message_text = $1, is_edited = TRUE, updated_at = NOW()
             WHERE id = $2 AND user_id = $3 AND sender_role = 'user'
             RETURNING *`,
            [newText, msgId, userId]
        );

        if (updated.rows.length === 0) return res.status(404).json({ ok: false, message: 'Message not found' });
        if (wantsJson) return res.json({ ok: true, message: updated.rows[0] });
        return res.redirect('/support');
    } catch (err) {
        return res.status(500).json({ ok: false, message: 'Server error' });
    }
};

exports.deleteUserMessage = async (req, res) => {
    const wantsJson = (req.headers.accept || '').includes('application/json');
    try {
        const msgId = parseInt(req.params.id, 10);
        const userId = req.session.user.id;

        const existing = await db.query(
            'SELECT id, image_url FROM support_messages WHERE id = $1 AND user_id = $2 AND sender_role = $3',
            [msgId, userId, 'user']
        );

        if (existing.rows.length === 0) return res.status(404).json({ ok: false, message: 'Message not found' });

        await db.query('DELETE FROM support_messages WHERE id = $1', [msgId]);
        safeUnlink(existing.rows[0].image_url);

        if (wantsJson) return res.json({ ok: true });
        return res.redirect('/support');
    } catch (err) {
        return res.status(500).json({ ok: false, message: 'Server error' });
    }
};

exports.getMessagesJson = async (req, res) => {
    try {
        const userId = req.session.user.id;
        await db.query(
            "UPDATE support_messages SET is_read = TRUE WHERE user_id = $1 AND sender_role = 'admin' AND is_read = FALSE",
            [userId]
        );
        const messagesRes = await db.query(
            'SELECT * FROM support_messages WHERE user_id = $1 ORDER BY id ASC LIMIT 200',
            [userId]
        );
        return res.json({ ok: true, messages: messagesRes.rows });
    } catch (err) {
        return res.status(500).json({ ok: false, messages: [] });
    }
};