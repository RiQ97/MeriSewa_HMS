const jwt = require('jsonwebtoken');

// In-Memory Data Store
const TENANTS = [
  { _id: 'tenant_1', name: 'City Hospital', domain: 'city-hospital.merisewa.com', licenseNo: 'LIC-123456', status: 'ACTIVE' }
];

const USERS = [
  { 
    _id: 'user_1', 
    firstName: 'Super', 
    lastName: 'Admin', 
    email: 'super@merisewa.com', 
    password: 'password123', 
    roles: ['SUPER_ADMIN'], 
    tenantId: 'tenant_1' 
  },
  { 
    _id: 'user_2', 
    firstName: 'Hospital', 
    lastName: 'Admin', 
    email: 'admin@cityhospital.com', 
    password: 'password123', 
    roles: ['HOSPITAL_ADMIN'], 
    tenantId: 'tenant_1' 
  },
  { 
    _id: 'user_3', 
    firstName: 'Robert', 
    lastName: 'Fox', 
    email: 'doctor@cityhospital.com', 
    password: 'password123', 
    roles: ['DOCTOR'], 
    department: 'Cardiology', 
    tenantId: 'tenant_1' 
  },
  { 
    _id: 'user_4', 
    firstName: 'Sarah', 
    lastName: 'Jones', 
    email: 'nurse@cityhospital.com', 
    password: 'password123', 
    roles: ['NURSE'], 
    tenantId: 'tenant_1' 
  },
  { 
    _id: 'user_5', 
    firstName: 'Emily', 
    lastName: 'Clark', 
    email: 'reception@cityhospital.com', 
    password: 'password123', 
    roles: ['RECEPTIONIST'], 
    tenantId: 'tenant_1' 
  }
];

const generateToken = (userId, tenantId, roles) => {
  return jwt.sign({ userId, tenantId, roles }, process.env.JWT_SECRET || 'secret123', {
    expiresIn: '1h',
  });
};

// @desc    Auth user & get token
// @route   POST /api/auth/login
// @access  Public
const loginUser = async (req, res) => {
  const { email, password } = req.body;

  // Simple check (In real app, use bcrypt)
  const user = USERS.find(u => u.email === email && u.password === password);

  if (user) {
    const token = generateToken(user._id, user.tenantId, user.roles);
    
    res.json({
      accessToken: token,
      user: {
        _id: user._id,
        firstName: user.firstName,
        lastName: user.lastName,
        email: user.email,
        roles: user.roles,
        tenantId: user.tenantId
      }
    });
  } else {
    res.status(401).json({ message: 'Invalid email or password' });
  }
};

// @desc    Register a new hospital (Tenant) + Admin User
// @route   POST /api/auth/register-hospital
// @access  Public
const registerHospital = async (req, res) => {
  const { hospitalName, licenseNo, adminEmail, adminPassword, adminName } = req.body;

  const tenantExists = TENANTS.find(t => t.licenseNo === licenseNo);
  if (tenantExists) {
    return res.status(400).json({ message: 'Hospital with this license already exists' });
  }

  const newTenant = {
    _id: `tenant_${TENANTS.length + 1}`,
    name: hospitalName,
    domain: hospitalName.toLowerCase().replace(/\s+/g, '-') + '.merisewa.com',
    licenseNo,
    adminEmail,
    status: 'ACTIVE'
  };
  TENANTS.push(newTenant);

  const newUser = {
    _id: `user_${USERS.length + 1}`,
    firstName: adminName.split(' ')[0],
    lastName: adminName.split(' ')[1] || 'Admin',
    email: adminEmail,
    password: adminPassword,
    roles: ['HOSPITAL_ADMIN'],
    tenantId: newTenant._id
  };
  USERS.push(newUser);

  const token = generateToken(newUser._id, newTenant._id, newUser.roles);

  res.status(201).json({
    accessToken: token,
    user: {
      _id: newUser._id,
      name: `${newUser.firstName} ${newUser.lastName}`,
      email: newUser.email,
      roles: newUser.roles,
      tenantId: newTenant._id
    }
  });
};

module.exports = { loginUser, registerHospital };
