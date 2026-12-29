require('dotenv').config();
const mongoose = require('mongoose');
const connectDatabase = require('../src/config/database');
const Sensor = require('../src/models/sensor.model');
const data = require('../data/sensors.json');

async function seed() {
    await connectDatabase();
    const count = await Sensor.countDocuments();
    if (count > 0) {
        console.log(`Collection already has ${count} documents, skipping seed.`);
        return;
    }
    await Sensor.insertMany(data);
    console.log(`Inserted ${data.length} demo sensors`);
}

seed().catch(err => {
    console.error('Seed failed:', err.name);
    process.exitCode = 1;
}).finally(() => mongoose.disconnect());
