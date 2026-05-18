const express = require('express');
const ctrl = require('../controllers/salon.controller');

const router = express.Router();

router.get('/', ctrl.list);
router.get('/:id', ctrl.detail);

module.exports = router;
