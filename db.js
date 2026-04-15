var mysql = require('mysql');

if (!process.env.DB_USER || !process.env.DB_NAME) {
  console.warn('Database configuration incomplete: set DB_USER and DB_NAME. App can start, but database operations will fail until configured.');
}

var pool = mysql.createPool({
  host: process.env.DB_HOST || '127.0.0.1',
  port: process.env.DB_PORT ? parseInt(process.env.DB_PORT, 10) : 3306,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME
});

module.exports = pool;
