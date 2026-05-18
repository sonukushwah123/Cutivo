const express = require('express');

const router = express.Router();

router.use('/auth', require('./auth.routes'));
router.use('/salons', require('./salon.routes'));
router.use('/bookings', require('./booking.routes'));
router.use('/reviews', require('./review.routes'));

module.exports = router;
