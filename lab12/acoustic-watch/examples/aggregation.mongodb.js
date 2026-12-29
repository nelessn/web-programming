use('acoustic_guard');

// 1. All documents
db.sensors.find({});

// 2. Active sensors with batteryLevel >= 20
db.sensors.find({ status: 'active', batteryLevel: { $gte: 20 } });

// 3. Aggregation by status in Lviv
db.sensors.aggregate([
    { $match: { location: 'Львів' } },
    { $group: { _id: '$status', total: { $sum: 1 } } },
    { $sort: { _id: 1 } }
]);

// 4. Indexes and explain plan
db.sensors.getIndexes();
db.sensors.find({ location: 'Львів' }).explain('executionStats');
db.sensors.find({ location: 'Львів' }).hint({ location: 1 }).explain('executionStats');
