const env = require('./env');

// Windows Authentication needs the msnodesqlv8 driver; SQL login uses the
// default tedious driver bundled with `mssql`.
const useWindowsAuth = env.db.auth === 'windows';
const sql = useWindowsAuth ? require('mssql/msnodesqlv8') : require('mssql');

const poolConfig = useWindowsAuth
  ? {
      server: env.db.server,
      database: env.db.database,
      driver: 'msnodesqlv8',
      options: {
        trustedConnection: true,
        enableArithAbort: true,
        encrypt: env.db.encrypt,
        trustServerCertificate: env.db.trustServerCertificate,
      },
      pool: { max: 10, min: 0, idleTimeoutMillis: 30000 },
    }
  : {
      server: env.db.server,
      port: env.db.port,
      database: env.db.database,
      user: env.db.user,
      password: env.db.password,
      options: {
        encrypt: env.db.encrypt,
        trustServerCertificate: env.db.trustServerCertificate,
      },
      pool: { max: 10, min: 0, idleTimeoutMillis: 30000 },
    };

// Single shared connection pool for the whole app.
const poolPromise = new sql.ConnectionPool(poolConfig)
  .connect()
  .then((pool) => {
    console.log(`Connected to SQL Server (${useWindowsAuth ? 'Windows' : 'SQL'} auth)`);
    return pool;
  })
  .catch((err) => {
    console.error('SQL Server connection failed:', err.message);
    throw err;
  });

/**
 * Runs a parameterised query. Accepts positional placeholders ($1, $2, ...)
 * for a pg-like call style; they are mapped to MSSQL named params (@p1, @p2).
 * Returns { rows, rowCount } so existing controllers keep working.
 */
async function query(text, params = []) {
  const pool = await poolPromise;
  const request = pool.request();
  params.forEach((value, i) => request.input(`p${i + 1}`, value));
  const sqlText = text.replace(/\$(\d+)/g, (_, n) => `@p${n}`);
  const result = await request.query(sqlText);
  const rows = result.recordset || [];
  return {
    rows,
    rowCount: result.recordset
      ? rows.length
      : (result.rowsAffected ? result.rowsAffected[0] : 0),
  };
}

module.exports = { sql, poolPromise, query };
