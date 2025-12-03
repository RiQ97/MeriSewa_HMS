const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
// const connectDB = require('./config/db'); // Disabled for In-Memory
const authRoutes = require('./routes/authRoutes');
const patientRoutes = require('./routes/patientRoutes');
const dashboardRoutes = require('./routes/dashboardRoutes');

dotenv.config();
// connectDB(); // Disabled

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/patients', patientRoutes);
app.use('/api', dashboardRoutes); // Mounts /api/stats, /api/charts/*

// Mock Data Endpoints removed - now served by dashboardRoutes

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
