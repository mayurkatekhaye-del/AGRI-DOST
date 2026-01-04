const { Pool } = require('pg');

async function initDb() {
  const connectionString = process.env.DATABASE_URL;
  const pool = new Pool({ connectionString });
  // Create minimal tables if not exist
  await pool.query(`
  CREATE TABLE IF NOT EXISTS users (
    id SERIAL PRIMARY KEY,
    username TEXT UNIQUE,
    password_hash TEXT,
    role TEXT DEFAULT 'user',
    created_at TIMESTAMP DEFAULT now()
  );

  CREATE TABLE IF NOT EXISTS farms (
    id SERIAL PRIMARY KEY,
    owner_id INTEGER REFERENCES users(id),
    name TEXT,
    location JSONB,
    created_at TIMESTAMP DEFAULT now()
  );

  CREATE TABLE IF NOT EXISTS zones (
    id SERIAL PRIMARY KEY,
    farm_id INTEGER REFERENCES farms(id),
    name TEXT,
    config JSONB,
    created_at TIMESTAMP DEFAULT now()
  );

  CREATE TABLE IF NOT EXISTS sensor_data (
    time TIMESTAMP NOT NULL DEFAULT now(),
    device_id TEXT,
    topic TEXT,
    payload JSONB
  );
  `);
  return pool;
}

module.exports = { initDb };
