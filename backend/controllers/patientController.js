const PATIENTS = [
    {
        _id: 'p1',
        tenantId: 'tenant_1',
        patientId: 'CITY-P-1001',
        name: 'Jane Cooper',
        age: 32,
        gender: 'Female',
        contact: '555-0123',
        diagnosis: 'Migraine',
        status: 'On Treatment',
        doctor: 'Dr. Robert Fox',
        admissionDate: '2025-03-22T10:00:00Z'
    },
    {
        _id: 'p2',
        tenantId: 'tenant_1',
        patientId: 'CITY-P-1002',
        name: 'Guy Hawkins',
        age: 45,
        gender: 'Male',
        contact: '555-0124',
        diagnosis: 'Fracture',
        status: 'Admitted',
        doctor: 'Dr. Albert Flores',
        admissionDate: '2025-03-21T14:30:00Z'
    }
];

// @desc    Get all patients
// @route   GET /api/patients
// @access  Private
const getPatients = async (req, res) => {
    // Filter by tenant
    const patients = PATIENTS.filter(p => p.tenantId === req.user.tenantId);
    res.json(patients);
};

// @desc    Get single patient
// @route   GET /api/patients/:id
// @access  Private
const getPatientById = async (req, res) => {
    const patient = PATIENTS.find(p => p._id === req.params.id && p.tenantId === req.user.tenantId);
    if (patient) {
        res.json(patient);
    } else {
        res.status(404).json({ message: 'Patient not found' });
    }
};

// @desc    Create patient
// @route   POST /api/patients
// @access  Private
const createPatient = async (req, res) => {
    const { name, age, gender, contact, diagnosis, status, doctor } = req.body;

    const newPatient = {
        _id: `p${PATIENTS.length + 1}`,
        tenantId: req.user.tenantId,
        patientId: `CITY-P-${1000 + PATIENTS.length + 1}`,
        name,
        age,
        gender,
        contact,
        diagnosis,
        status: status || 'Outpatient',
        doctor,
        admissionDate: new Date().toISOString()
    };

    PATIENTS.push(newPatient);
    res.status(201).json(newPatient);
};

// @desc    Update patient
// @route   PUT /api/patients/:id
// @access  Private
const updatePatient = async (req, res) => {
    const index = PATIENTS.findIndex(p => p._id === req.params.id && p.tenantId === req.user.tenantId);

    if (index !== -1) {
        const updatedPatient = { ...PATIENTS[index], ...req.body };
        PATIENTS[index] = updatedPatient;
        res.json(updatedPatient);
    } else {
        res.status(404).json({ message: 'Patient not found' });
    }
};

// @desc    Delete patient
// @route   DELETE /api/patients/:id
// @access  Private
const deletePatient = async (req, res) => {
    const index = PATIENTS.findIndex(p => p._id === req.params.id && p.tenantId === req.user.tenantId);

    if (index !== -1) {
        PATIENTS.splice(index, 1);
        res.json({ message: 'Patient removed' });
    } else {
        res.status(404).json({ message: 'Patient not found' });
    }
};

module.exports = {
    getPatients,
    getPatientById,
    createPatient,
    updatePatient,
    deletePatient
};
