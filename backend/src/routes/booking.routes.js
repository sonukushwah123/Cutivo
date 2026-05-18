const express = require('express');
const { authenticate } = require('../middleware/auth');
const ctrl = require('../controllers/booking.controller');

const router = express.Router();

router.use(authenticate);
router.post('/', ctrl.create);
router.get('/my-bookings', ctrl.myBookings);
router.get('/:id', ctrl.detail);
router.delete('/:id', ctrl.cancel);

module.exports = router;
