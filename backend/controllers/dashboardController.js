const { PATIENTS, USERS } = require('../data/store');

// @desc    Get dashboard statistics
// @route   GET /api/stats
// @access  Private
const getStats = async (req, res) => {
    // In a real app, we would filter by tenantId from req.user
    // const tenantId = req.user.tenantId;

    const totalPatients = PATIENTS.length;
    const admittedPatients = PATIENTS.filter(p => p.status === 'Admitted').length;
    const activeDoctors = USERS.filter(u => u.roles.includes('DOCTOR')).length;

    // Mocking appointments for now as we don't have a full appointments system yet
    const pendingAppointments = 12;

    const stats = [
        { title: 'Total Patients', value: totalPatients.toString(), change: '+12%', icon: 'Users', color: 'blue' },
        { title: 'Admitted', value: admittedPatients.toString(), change: '+4%', icon: 'Bed', color: 'purple' },
        { title: 'Active Doctors', value: activeDoctors.toString(), change: '0%', icon: 'Stethoscope', color: 'green' },
        { title: 'Pending Appts', value: pendingAppointments.toString(), change: '-2%', icon: 'Calendar', color: 'orange' }
    ];

    res.json(stats);
};

// @desc    Get chart data
// @route   GET /api/charts/patient-overview
// @access  Private
const getPatientOverview = async (req, res) => {
    // Mock chart data - in real app, aggregate from DB
    const data = [
        { name: 'Jan', patients: 40, admitted: 24 },
        { name: 'Feb', patients: 30, admitted: 13 },
        { name: 'Mar', patients: 20, admitted: 98 },
        { name: 'Apr', patients: 27, admitted: 39 },
        { name: 'May', patients: 18, admitted: 48 },
        { name: 'Jun', patients: 23, admitted: 38 },
        { name: 'Jul', patients: 34, admitted: 43 },
    ];
    res.json(data);
};

// @desc    Get department data
// @route   GET /api/charts/departments
// @access  Private
const getDepartmentData = async (req, res) => {
    // Mock department data
    const data = [
        { name: 'Cardiology', value: 35, color: '#3B82F6' },
        { name: 'Neurology', value: 25, color: '#8B5CF6' },
        { name: 'Pediatrics', value: 20, color: '#10B981' },
        { name: 'Orthopedics', value: 20, color: '#F59E0B' },
    ];
    res.json(data);
};

module.exports = {
    getStats,
    getPatientOverview,
    getDepartmentData
};
