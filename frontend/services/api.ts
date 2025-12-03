const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

// Auth
export const login = async (email, password) => {
    const response = await fetch(`${API_URL}/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
    });
    const data = await response.json();
    if (!response.ok) throw new Error(data.message || 'Login failed');
    return data;
};

// Patient API
const getAuthHeader = () => {
    const user = JSON.parse(localStorage.getItem('user') || '{}');
    return user.token ? { 'Authorization': `Bearer ${user.token}` } : {};
};

// Helper for authenticated requests
const authFetch = async (endpoint: string, options: any = {}) => {
    // Get token from localStorage
    const token = localStorage.getItem('token');
    const headers = {
        'Content-Type': 'application/json',
        ...(token ? { 'Authorization': `Bearer ${token}` } : {})
    };

    const response = await fetch(`${API_URL}${endpoint}`, {
        ...options,
        headers: { ...headers, ...options.headers }
    });

    if (!response.ok) {
        const error = await response.json();
        throw new Error(error.message || 'API request failed');
    }
    return response.json();
};

export const fetchPatients = async () => {
    return authFetch('/patients');
};

export const fetchPatientById = async (id) => {
    return authFetch(`/patients/${id}`);
};

export const createPatient = async (patientData) => {
    return authFetch('/patients', {
        method: 'POST',
        body: JSON.stringify(patientData)
    });
};

export const updatePatient = async (id, patientData) => {
    return authFetch(`/patients/${id}`, {
        method: 'PUT',
        body: JSON.stringify(patientData)
    });
};

export const deletePatient = async (id) => {
    return authFetch(`/patients/${id}`, {
        method: 'DELETE'
    });
};

// Dashboard Data
export const fetchStats = async () => {
    const response = await fetch(`${API_URL}/stats`);
    return response.json();
};

export const fetchChartData = async () => {
    const response = await fetch(`${API_URL}/charts/patient-overview`);
    return response.json();
};

export const fetchDepartmentData = async () => {
    const response = await fetch(`${API_URL}/charts/departments`);
    return response.json();
};

export const fetchRecentPatients = async () => {
    const response = await fetch(`${API_URL}/patients/recent`);
    return response.json();
};

export const fetchDoctors = async () => {
    const response = await fetch(`${API_URL}/doctors`);
    return response.json();
};
