const mongoose = require('mongoose');
const dotenv = require('dotenv');
const connectDB = require('./config/db');
const Tenant = require('./models/Tenant');
const User = require('./models/User');

dotenv.config();
connectDB();

const importData = async () => {
    try {
        await Tenant.deleteMany();
        await User.deleteMany();

        // 1. Create Default Tenant
        const tenant = await Tenant.create({
            name: 'City Hospital',
            domain: 'city-hospital.merisewa.com',
            licenseNo: 'LIC-123456',
            adminEmail: 'admin@cityhospital.com',
            status: 'ACTIVE'
        });

        console.log('Tenant Created:', tenant.name);

        // 2. Create Users
        const users = [
            {
                firstName: 'Super',
                lastName: 'Admin',
                email: 'super@merisewa.com',
                password: 'password123',
                roles: ['SUPER_ADMIN'],
                tenantId: tenant._id
            },
            {
                firstName: 'Hospital',
                lastName: 'Admin',
                email: 'admin@cityhospital.com',
                password: 'password123',
                roles: ['HOSPITAL_ADMIN'],
                tenantId: tenant._id
            },
            {
                firstName: 'Robert',
                lastName: 'Fox',
                email: 'doctor@cityhospital.com',
                password: 'password123',
                roles: ['DOCTOR'],
                department: 'Cardiology',
                tenantId: tenant._id
            },
            {
                firstName: 'Sarah',
                lastName: 'Jones',
                email: 'nurse@cityhospital.com',
                password: 'password123',
                roles: ['NURSE'],
                tenantId: tenant._id
            }
        ];

        await User.insertMany(users);

        console.log('Users Imported!');
        process.exit();
    } catch (error) {
        console.error(`${error}`);
        process.exit(1);
    }
};

importData();
