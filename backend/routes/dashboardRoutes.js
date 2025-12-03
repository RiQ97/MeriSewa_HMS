const express = require('express');
const router = express.Router();
const { getStats, getPatientOverview, getDepartmentData } = require('../controllers/dashboardController');
const { protect } = require('../middleware/authMiddleware');

router.get('/stats', protect, getStats);
router.get('/charts/patient-overview', protect, getPatientOverview);
router.get('/charts/departments', protect, getDepartmentData);

module.exports = router;
