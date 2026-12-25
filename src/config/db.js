const { Pool } = require('pg');
require('dotenv').config();

// إعداد الاتصال بقاعدة البيانات مع مراعاة بيئة الإنتاج (SSL) والأداء (Pooling)
const poolConfig = process.env.DATABASE_URL
    ? {
        connectionString: process.env.DATABASE_URL,
        ssl: process.env.NODE_ENV === 'production' ? { rejectUnauthorized: false } : false,
      }
    : {
        user: process.env.DB_USER,
        host: process.env.DB_HOST === 'localhost' ? '127.0.0.1' : process.env.DB_HOST,
        database: process.env.DB_NAME,
        password: process.env.DB_PASSWORD,
        port: Number(process.env.DB_PORT) || 5432,
        ssl: process.env.NODE_ENV === 'production' ? { rejectUnauthorized: false } : false,
      };

const pool = new Pool({
    ...poolConfig,
    max: 20, // أقصى عدد اتصالات متزامنة
    idleTimeoutMillis: 30000, // إغلاق الاتصالات الخاملة بعد 30 ثانية
    connectionTimeoutMillis: 5000, // مهلة انتظار الاتصال 5 ثواني
});

// دالة مساعدة لتنفيذ الاستعلامات (Parameterized Queries لمنع SQL Injection)
const query = async (text, params) => {
    const start = Date.now();
    const res = await pool.query(text, params);
    if (process.env.NODE_ENV === 'development') {
        const duration = Date.now() - start;
        // تسجيل فقط الاستعلامات البطيئة لتجنب إغراق الـ console
        if (duration > 100) {
            console.warn(`⚠️ Slow Query (${duration}ms):`, text.replace(/\s+/g, ' ').trim());
        }
    }
    return res;
};

// اختبار الاتصال عند التشغيل
pool.query('SELECT NOW()')
    .then(() => {
        console.log(`✅ PostgreSQL Connected Successfully to "${process.env.DB_NAME || 'DATABASE_URL'}"`);
    })
    .catch((err) => {
        console.error('❌ PostgreSQL Connection Failed:', err.message);
    });

pool.on('error', (err) => {
    console.error('❌ Unexpected PostgreSQL Pool Error:', err.message);
});

module.exports = {
    query,
    pool,
};