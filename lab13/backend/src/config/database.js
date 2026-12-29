const mongoose = require('mongoose');

async function connectDatabase() {
    if (!process.env.MONGODB_URI) {
        throw new Error('MONGODB_URI is missing');
    }
    const dbName = process.env.MONGODB_DB || 'acoustic_guard';
    await mongoose.connect(process.env.MONGODB_URI, {
        dbName,
        serverSelectionTimeoutMS: 10000
    });
    console.log(`MongoDB connected: ${dbName}`);
}

module.exports = connectDatabase;
