const express = require('express');
const { authenticate } = require('../middleware/auth');
const ctrl = require('../controllers/review.controller');

const router = express.Router();

router.get('/:salonId', ctrl.listForSalon);
router.post('/', authenticate, ctrl.create);

module.exports = router;
