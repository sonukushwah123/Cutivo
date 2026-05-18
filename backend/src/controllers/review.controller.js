const db = require('../config/db');

// GET /api/reviews/:salonId
async function listForSalon(req, res, next) {
  try {
    const { rows } = await db.query(
      `SELECT r.review_id, r.rating, r.review_text, r.created_at,
              u.name AS customer_name
       FROM reviews r
       JOIN users u ON u.user_id = r.customer_id
       WHERE r.salon_id = $1
       ORDER BY r.created_at DESC`,
      [req.params.salonId]
    );
    res.json({ reviews: rows });
  } catch (err) {
    next(err);
  }
}

// POST /api/reviews
async function create(req, res, next) {
  try {
    const { salon_id, booking_id, rating, review_text } = req.body;
    if (!salon_id || !rating) {
      return res.status(400).json({ error: 'salon_id and rating are required' });
    }
    if (rating < 1 || rating > 5) {
      return res.status(400).json({ error: 'rating must be between 1 and 5' });
    }

    const { rows } = await db.query(
      `INSERT INTO reviews (customer_id, salon_id, booking_id, rating, review_text)
       OUTPUT INSERTED.*
       VALUES ($1, $2, $3, $4, $5)`,
      [req.user.user_id, salon_id, booking_id || null, rating, review_text || null]
    );
    res.status(201).json({ review: rows[0] });
  } catch (err) {
    next(err);
  }
}

module.exports = { listForSalon, create };
