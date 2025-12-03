// Shared In-Memory Data Store
// This acts as a temporary database for the prototype

const USERS = [
    {
        _id: 'u1',
        tenantId: 'tenant_1',
        name: 'Dr. Smith',
        email: 'doctor@hospital.com',
        password: '$2a$10$hashedpassword', // Mock hashed password
        roles: ['DOCTOR'],
        department: 'Cardiology'
    },
    {
        _id: 'u2',
        tenantId: 'tenant_1',
        name: 'Nurse Sarah',
        email: 'nurse@hospital.com',
        password: '$2a$10$hashedpassword',
        roles: ['NURSE'],
        department: 'Emergency'
    },
    {
        _id: 'u3',
        tenantId: 'tenant_1',
        name: 'Admin User',
        email: 'admin@hospital.com',
        password: '$2a$10$hashedpassword',
        roles: ['HOSPITAL_ADMIN']
    }
];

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
        doctor: 'Dr. Smith',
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

const APPOINTMENTS = [];

module.exports = {
    USERS,
    PATIENTS,
    APPOINTMENTS
};
