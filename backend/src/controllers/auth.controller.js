const bcrypt = require('bcryptjs');
const db = require('../config/db');
const { signAccessToken, signRefreshToken, verifyRefreshToken } = require('../utils/token');

const VALID_ROLES = ['customer', 'vendor', 'admin'];

// POST /api/auth/register
async function register(req, res, next) {
  try {
    const { name, email, phone, password, role = 'customer' } = req.body;
    if (!name || !email || !password) {
      return res.status(400).json({ error: 'name, email and password are required' });
    }
    if (!VALID_ROLES.includes(role)) {
      return res.status(400).json({ error: 'invalid role' });
    }

    const exists = await db.query('SELECT 1 FROM users WHERE email = $1', [email]);
    if (exists.rowCount > 0) {
      return res.status(409).json({ error: 'email already registered' });
    }

    const passwordHash = await bcrypt.hash(password, 10);
    const { rows } = await db.query(
      `INSERT INTO users (name, email, phone, password_hash, role)
       OUTPUT INSERTED.user_id, INSERTED.name, INSERTED.email,
              INSERTED.phone, INSERTED.role
       VALUES ($1, $2, $3, $4, $5)`,
      [name, email, phone || null, passwordHash, role]
    );

    const user = rows[0];
    res.status(201).json({ user, ...issueTokens(user) });
  } catch (err) {
    next(err);
  }
}

// POST /api/auth/login
async function login(req, res, next) {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return res.status(400).json({ error: 'email and password are required' });
    }

    const { rows } = await db.query(
      'SELECT user_id, name, email, phone, role, password_hash FROM users WHERE email = $1',
      [email]
    );
    const user = rows[0];
    if (!user || !(await bcrypt.compare(password, user.password_hash))) {
      return res.status(401).json({ error: 'invalid credentials' });
    }

    delete user.password_hash;
    res.json({ user, ...issueTokens(user) });
  } catch (err) {
    next(err);
  }
}

// POST /api/auth/refresh-token
function refresh(req, res) {
  const { refreshToken } = req.body;
  if (!refreshToken) return res.status(400).json({ error: 'refreshToken required' });
  try {
    const payload = verifyRefreshToken(refreshToken);
    const user = { user_id: payload.user_id, role: payload.role };
    res.json(issueTokens(user));
  } catch (err) {
    res.status(401).json({ error: 'invalid refresh token' });
  }
}

// POST /api/auth/logout
function logout(req, res) {
  // Stateless JWT: client discards tokens. Add a token blocklist here if needed.
  res.json({ message: 'logged out' });
}

function issueTokens(user) {
  const payload = { user_id: user.user_id, role: user.role };
  return {
    accessToken: signAccessToken(payload),
    refreshToken: signRefreshToken(payload),
  };
}

module.exports = { register, login, refresh, logout };
