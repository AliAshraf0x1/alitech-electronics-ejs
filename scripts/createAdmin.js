const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '..', '.env') });

const readline = require('readline');
const bcrypt = require('bcryptjs');
const db = require('../src/config/db');

const isStrongPassword = (password) => {
    if (!password || password.length < 8) return false;
    const hasUpper = /[A-Z]/.test(password);
    const hasLower = /[a-z]/.test(password);
    const hasNumber = /[0-9]/.test(password);
    const hasSymbol = /[^A-Za-z0-9]/.test(password);
    return hasUpper && hasLower && hasNumber && hasSymbol;
};

const askQuestion = (query) => {
    return new Promise((resolve) => {
        const rl = readline.createInterface({
            input: process.stdin,
            output: process.stdout,
        });
        rl.question(query, (answer) => {
            rl.close();
            resolve(answer);
        });
    });
};

const main = async () => {
    try {
        // دعم CLI Args: node scripts/createAdmin.js email password [name]
        let email = process.argv[2];
        let password = process.argv[3];
        let name = process.argv[4] || 'Ali';

        // لو مفيش args، نستخدم env أو نسأل interactively
        if (!email) email = process.env.ADMIN_EMAIL;
        if (!password) password = process.env.ADMIN_PASSWORD;
        if (!name) name = process.env.ADMIN_NAME;

        if (!email) {
            email = (await askQuestion('Admin Email: ')).trim().toLowerCase();
        } else {
            email = String(email).trim().toLowerCase();
        }

        if (!password) {
            password = (await askQuestion('Admin Password (8+ chars, Upper, lower, number, symbol): ')).trim();
            const confirm = (await askQuestion('Confirm Password: ')).trim();
            if (password !== confirm) {
                console.error('ERROR: Passwords do not match!');
                process.exit(1);
            }
        }

        if (!name) {
            name = (await askQuestion('Admin Name [Ali]: ')).trim() || 'Ali';
        }

        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            console.error('ERROR: Invalid email format.');
            process.exit(1);
        }

        if (!isStrongPassword(password)) {
            console.error('ERROR: Weak password! Must be 8+ chars with uppercase, lowercase, number, and symbol (e.g. Ali@12345).');
            process.exit(1);
        }

        const salt = await bcrypt.genSalt(12);
        const passwordHash = await bcrypt.hash(password, salt);

        const existing = await db.query('SELECT id, role FROM users WHERE email = $1', [email]);

        if (existing.rows.length > 0) {
            const userId = existing.rows[0].id;
            await db.query(
                `UPDATE users
                 SET name = $1, password_hash = $2, role = 'admin', is_verified = TRUE, otp_code = NULL, otp_expires = NULL
                 WHERE id = $3`,
                [name, passwordHash, userId]
            );
            console.log(`SUCCESS: Updated existing user #${userId} (${email}) to ADMIN with new password.`);
        } else {
            const result = await db.query(
                `INSERT INTO users (name, email, password_hash, role, is_verified)
                 VALUES ($1, $2, $3, 'admin', TRUE)
                 RETURNING id, name, email, role`,
                [name, email, passwordHash]
            );
            console.log(`SUCCESS: Created new ADMIN #${result.rows[0].id} (${result.rows[0].email}).`);
        }
    } catch (err) {
        console.error('ERROR:', err.message);
        process.exitCode = 1;
    } finally {
        await db.pool.end();
    }
};

main();