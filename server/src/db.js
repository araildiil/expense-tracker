import pg from 'pg';

const { Pool, types } = pg;

types.setTypeParser(types.builtins.DATE, (value) => value);
types.setTypeParser(types.builtins.NUMERIC, Number);

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
});

pool.on('error', (error) => {
  console.error('Database connection error:', error.message);
});

export default pool;
