const mongoose = require('mongoose');

const PatientSchema = new mongoose.Schema({
    tenantId: { type: mongoose.Schema.Types.ObjectId, ref: 'Tenant', required: true },
    patientId: { type: String, required: true }, // e.g., TENANT-P-1001
    name: { type: String, required: true },
    age: { type: Number },
    gender: { type: String },
    contact: { type: String },
    diagnosis: { type: String },
    status: {
        type: String,
        enum: ['Admitted', 'Outpatient', 'Discharged', 'Recovered', 'On Treatment'],
        default: 'Outpatient'
    },
    doctor: { type: String }, // Could be a reference to User
    admissionDate: { type: Date, default: Date.now },
    createdAt: { type: Date, default: Date.now }
});

// Compound index for tenant isolation
PatientSchema.index({ tenantId: 1, patientId: 1 }, { unique: true });

module.exports = mongoose.model('Patient', PatientSchema);
