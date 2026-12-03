'use strict';

import { NoiseSensor } from './models/NoiseSensor.js';
import { NoiseMeasurement } from './models/NoiseMeasurement.js';
import { MonitoringSystem } from './services/MonitoringSystem.js';

// Початкові дані
const sensorsData = [
    { id: 'NS-01', district: 'Галицький', location: 'просп. Свободи, 1', noiseLevel: 52 },
    { id: 'NS-02', district: 'Франківський', location: 'вул. Наукова, 10', noiseLevel: 68 },
    { id: 'NS-03', district: 'Шевченківський', location: 'просп. Чорновола, 20', noiseLevel: 83 }
];

// Ініціалізація системи
const system = new MonitoringSystem();
sensorsData.forEach(data => system.addSensor(NoiseSensor.fromObject(data)));

const sensor1 = system.findSensorById('NS-01');
sensor1.addMeasurement(new NoiseMeasurement(54));
sensor1.updateNoiseLevel(58);

// Рендеринг карток на сторінці
function renderSensorCards() {
    const container = document.querySelector('#sensors-list');
    if (!container) return;
    
    container.innerHTML = '';

    system.sensors.forEach(sensor => {
        const status = sensor.getStatus();
        
        const card = document.createElement('article');
        card.className = `card monitor-card card--${status}`; 
        
        card.innerHTML = `
            <p><strong>ID:</strong> ${sensor.id}</p>
            <p><strong>Район:</strong> ${sensor.district}</p>
            <p><strong>Локація:</strong> ${sensor.location}</p>
            <p><strong>Рівень:</strong> ${sensor.noiseLevel} дБ</p>
            <p><strong>Статус:</strong> ${status}</p>
        `;
        
        container.appendChild(card);
    });
}

renderSensorCards();

console.group('Звіт системи моніторингу');
console.log('Всі сенсори:', system.sensors);
console.log('Критичні сенсори:', system.getCriticalSensors().map(s => s.id));
console.log('Середній рівень:', system.getAverageNoiseLevel().toFixed(2), 'дБ');
console.groupEnd();
