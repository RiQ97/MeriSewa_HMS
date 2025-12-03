const express = require('express');
const router = express.Router();
const { loginUser, registerHospital } = require('../controllers/authController');

router.post('/login', loginUser);
router.post('/register-hospital', registerHospital);

module.exports = router;
