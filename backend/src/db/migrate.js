const fs = require('fs');
const path = require('path');
const { poolPromise } = require('../config/db');

async function migrate() {
  const schema = fs.readFileSync(path.join(__dirname, 'schema.sql'), 'utf8');
  try {
    const pool = await poolPromise;
    await pool.request().query(schema);
    console.log('Schema applied successfully.');
  } catch (err) {
    console.error('Migration failed:', err.message);
    process.exitCode = 1;
  } finally {
    process.exit();
  }
}

migrate();
