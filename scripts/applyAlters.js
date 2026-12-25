const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '..', '.env') });
const db = require('../src/config/db');

(async () => {
  try {
    await db.query(`
      ALTER TABLE support_messages ADD COLUMN IF NOT EXISTS file_name VARCHAR(255);
      ALTER TABLE support_messages ADD COLUMN IF NOT EXISTS file_type VARCHAR(100);
      ALTER TABLE support_messages ADD COLUMN IF NOT EXISTS is_edited BOOLEAN NOT NULL DEFAULT FALSE;
      ALTER TABLE support_messages ADD COLUMN IF NOT EXISTS updated_at TIMESTAMPTZ;
    `);
    console.log('✅ Alter done');
  } catch (e) {
    console.error('❌', e.message);
    process.exitCode = 1;
  } finally {
    await db.pool.end();
  }
})();