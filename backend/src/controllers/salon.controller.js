const db = require('../config/db');

// GET /api/salons?city=&minRating=&q=
async function list(req, res, next) {
  try {
    const { city, minRating, q } = req.query;
    const where = ['is_active = true'];
    const params = [];

    if (city) {
      params.push(city);
      where.push(`city LIKE $${params.length}`);
    }
    if (minRating) {
      params.push(Number(minRating));
      where.push(`average_rating >= $${params.length}`);
    }
    if (q) {
      params.push(`%${q}%`);
      where.push(`name LIKE $${params.length}`);
    }

    const { rows } = await db.query(
      `SELECT TOP 50 salon_id, name, city, address, average_rating, review_count,
              banner_photo_url
       FROM salons
       WHERE ${where.join(' AND ')}
       ORDER BY average_rating DESC`,
      params
    );
    res.json({ salons: rows });
  } catch (err) {
    next(err);
  }
}

// GET /api/salons/:id
async function detail(req, res, next) {
  try {
    const { rows } = await db.query('SELECT * FROM salons WHERE salon_id = $1', [req.params.id]);
    if (rows.length === 0) return res.status(404).json({ error: 'salon not found' });

    const services = await db.query(
      'SELECT * FROM services WHERE salon_id = $1 AND is_active = true',
      [req.params.id]
    );
    res.json({ salon: rows[0], services: services.rows });
  } catch (err) {
    next(err);
  }
}

module.exports = { list, detail };
