const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
const routes = require('./routes/sensor.routes');

const app = express();

const allowedOrigins = (process.env.CORS_ORIGIN || 'http://localhost:4200')
    .split(',')
    .map(origin => origin.trim().replace(/\/$/, ''))
    .filter(Boolean);

app.use(cors({
    origin: (origin, callback) => {
        if (!origin || allowedOrigins.includes(origin.replace(/\/$/, ''))) {
            return callback(null, true);
        }
        return callback(Object.assign(new Error('CORS origin not allowed'), { status: 403 }));
    }
}));

app.use(express.json({ limit: '32kb' }));

app.get('/', (req, res) => res.json({
    service: 'Acoustic Guard',
    endpoints: [
        '/health',
        '/api/sensors',
        '/api/sensors/search',
        '/api/sensors/statistics/summary',
        '/api/sensors/statistics/by-location',
        '/api/sensors/statistics/by-status',
        '/api/sensors/statistics/low-battery',
        '/api/sensors/statistics/top-noise'
    ]
}));

app.get('/health', (req, res) => {
    const connected = mongoose.connection.readyState === 1;
    res.status(connected ? 200 : 503).json({
        status: connected ? 'ok' : 'error',
        database: connected ? 'connected' : 'disconnected'
    });
});

app.use('/api/sensors', routes);

app.use((req, res) => res.status(404).json({ error: 'Route not found' }));

app.use((err, req, res, next) => {
    if (res.headersSent) return next(err);
    if (err.name === 'ValidationError' || err.name === 'CastError') {
        return res.status(400).json({ error: err.message });
    }
    if (err.status >= 400 && err.status < 500) {
        return res.status(err.status).json({ error: err.message });
    }
    console.error(err.name);
    res.status(500).json({ error: 'Internal server error' });
});

module.exports = app;
