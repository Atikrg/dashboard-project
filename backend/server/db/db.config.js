const sql = require('mssql/msnodesqlv8');

const config = {
  connectionString: 'Driver={ODBC Driver 17 for SQL Server};Server=localhost;Database=DashboardDB;Trusted_Connection=yes;',
  options: {
    trustedConnection: true,
    enableArithAbort: true
  },
  pool: {
    max: 10,
    min: 0,
    idleTimeoutMillis: 30000
  }
};

let pool = null;

async function getPool() {
  if (!pool) {
    try {
      pool = await sql.connect(config);
      console.log('✅ Connected with Windows Auth (Connection Pool Created)');
    } catch (err) {
      console.error('❌ Connection failed:', err.message);
      throw err;
    }
  }
  return pool;
}

module.exports = { getPool, sql };