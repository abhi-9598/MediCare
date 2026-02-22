const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const { createAppointment, getMyAppointments } = require('../controllers/appointmentController');

router.post('/', auth, createAppointment);
router.get('/', auth, getMyAppointments);

module.exports = router;
