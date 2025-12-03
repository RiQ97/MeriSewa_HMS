const express = require('express');
const router = express.Router();
const {
    getPatients,
    getPatientById,
    createPatient,
    updatePatient,
    deletePatient
} = require('../controllers/patientController');
const { protect, authorize } = require('../middleware/authMiddleware');

router.route('/')
    .get(protect, getPatients)
    .post(protect, authorize('DOCTOR', 'RECEPTIONIST', 'HOSPITAL_ADMIN'), createPatient);

router.route('/:id')
    .get(protect, getPatientById)
    .put(protect, authorize('DOCTOR', 'HOSPITAL_ADMIN'), updatePatient)
    .delete(protect, authorize('HOSPITAL_ADMIN'), deletePatient);

module.exports = router;
