const db = require('../config/db');

// POST /api/bookings
async function create(req, res, next) {
  try {
    const { salon_id, service_id, staff_id, station_id, booking_date, booking_time, amount } = req.body;
    if (!salon_id || !service_id || !booking_date || !booking_time) {
      return res.status(400).json({ error: 'salon_id, service_id, booking_date and booking_time are required' });
    }

    const { rows } = await db.query(
      `INSERT INTO bookings
         (customer_id, salon_id, service_id, staff_id, station_id,
          booking_date, booking_time, amount, status)
       OUTPUT INSERTED.*
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8, 'confirmed')`,
      [req.user.user_id, salon_id, service_id, staff_id || null, station_id || null,
        booking_date, booking_time, amount || 0]
    );
    res.status(201).json({ booking: rows[0] });
  } catch (err) {
    next(err);
  }
}

// GET /api/bookings/my-bookings
async function myBookings(req, res, next) {
  try {
    const { rows } = await db.query(
      `SELECT b.*, s.name AS salon_name, sv.name AS service_name
       FROM bookings b
       JOIN salons s ON s.salon_id = b.salon_id
       JOIN services sv ON sv.service_id = b.service_id
       WHERE b.customer_id = $1
       ORDER BY b.booking_date DESC, b.booking_time DESC`,
      [req.user.user_id]
    );
    res.json({ bookings: rows });
  } catch (err) {
    next(err);
  }
}

// GET /api/bookings/:id
async function detail(req, res, next) {
  try {
    const { rows } = await db.query(
      'SELECT * FROM bookings WHERE booking_id = $1 AND customer_id = $2',
      [req.params.id, req.user.user_id]
    );
    if (rows.length === 0) return res.status(404).json({ error: 'booking not found' });
    res.json({ booking: rows[0] });
  } catch (err) {
    next(err);
  }
}

// DELETE /api/bookings/:id
async function cancel(req, res, next) {
  try {
    const { reason } = req.body;
    const { rows } = await db.query(
      `UPDATE bookings
       SET status = 'cancelled', cancellation_reason = $1,
           cancellation_date = SYSUTCDATETIME()
       OUTPUT INSERTED.*
       WHERE booking_id = $2 AND customer_id = $3 AND status = 'confirmed'`,
      [reason || null, req.params.id, req.user.user_id]
    );
    if (rows.length === 0) return res.status(404).json({ error: 'booking not found or not cancellable' });
    res.json({ booking: rows[0] });
  } catch (err) {
    next(err);
  }
}

module.exports = { create, myBookings, detail, cancel };
