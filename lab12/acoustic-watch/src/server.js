require('dotenv').config();
const app = require('./app');
const connectDatabase = require('./config/database');
const Sensor = require('./models/sensor.model');
const demoData = require('../data/sensors.json');

async function start() {
    await connectDatabase();
    if (process.env.SEED_ON_START === 'true') {
        const count = await Sensor.countDocuments();
        if (count === 0) {
            await Sensor.insertMany(demoData);
            console.log(`Seeded ${demoData.length} demo sensors`);
        }
    }
    const port = process.env.PORT || 3000;
    app.listen(port, '0.0.0.0', () => console.log(`HTTP port ${port}`));
}

start().catch(err => {
    console.error('Startup failed:', err.name);
    process.exit(1);
});
