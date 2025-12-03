const mongoose = require('mongoose');

const connectDB = async () => {
    try {
        // Use environment variable or default local URI
        // For a real multi-tenant app, we might switch connections dynamically,
        // but for this prototype we'll use logical isolation (tenantId field)
        // as it's faster to implement and sufficient for the requirements.
        const conn = await mongoose.connect(process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/merisewa');

        console.log(`MongoDB Connected: ${conn.connection.host}`);
    } catch (error) {
        console.error(`Error: ${error.message}`);
        process.exit(1);
    }
};

module.exports = connectDB;
