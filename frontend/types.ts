
export interface StatMetric {
  title: string;
  value: string;
  trend: number;
  trendLabel: string; // e.g., "vs last month"
  iconName: 'users' | 'calendar' | 'activity' | 'bed';
  color: 'blue' | 'green' | 'purple' | 'orange';
}

export interface Patient {
  id: string;
  name: string;
  age?: number;
  gender?: string;
  phone?: string;
  email?: string;
  diagnosis: string;
  status: 'Recovered' | 'On Treatment' | 'Admitted' | 'Awaiting Surgery';
  admissionDate: string;
  doctor: string;
  imgUrl: string;
}

export interface Doctor {
  id: string;
  name: string;
  specialty: string;
  status: 'Available' | 'In Surgery' | 'On Leave';
  imgUrl: string;
}

export interface ChartDataPoint {
  name: string;
  inpatient: number;
  outpatient: number;
}

export interface DepartmentData {
  name: string;
  value: number;
  color: string;
}

export interface Medicine {
  name: string;
  dosage: string;
  frequency: string;
  duration: string;
}

export interface Prescription {
  id: string;
  patientName: string;
  age: number;
  gender: 'Male' | 'Female' | 'Other';
  diagnosis: string;
  medicines: Medicine[];
  date: string;
  status: 'Active' | 'Completed' | 'Discontinued';
  doctorName: string;
}

export interface Appointment {
  id: string;
  patientName: string;
  patientId?: string;
  doctorName: string;
  specialty: string;
  date: string;
  time: string;
  type: 'Check-up' | 'Consultation' | 'Surgery' | 'Emergency' | 'Follow-up';
  status: 'Scheduled' | 'Confirmed' | 'Completed' | 'Cancelled';
  notes?: string;
  avatarUrl?: string;
}

export enum ActiveTab {
  DASHBOARD = 'Dashboard',
  PATIENTS = 'Patients',
  APPOINTMENTS = 'Appointments',
  DOCTORS = 'Doctors',
  PRESCRIPTIONS = 'Prescriptions',
  MESSAGES = 'Messages',
  SETTINGS = 'Settings',
}