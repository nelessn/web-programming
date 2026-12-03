'use strict';

import { NoiseSensor } from './models/NoiseSensor.js';
import { NoiseMeasurement } from './models/NoiseMeasurement.js';
import { MonitoringSystem } from './services/MonitoringSystem.js';

const sensorsData = [
    { id: 'NS-01', district: 'Галицький', location: 'просп. Свободи, 1', noiseLevel: 52 },
    { id: 'NS-02', district: 'Франківський', location: 'вул. Наукова, 10', noiseLevel: 68 },
    { id: 'NS-03', district: 'Шевченківський', location: 'просп. Чорновола, 20', noiseLevel: 83 },
    { id: 'NS-04', district: 'Галицький', location: 'вул. Городоцька, 15', noiseLevel: 79 }
];

const system = new MonitoringSystem();
sensorsData.forEach(data => system.addSensor(NoiseSensor.fromObject(data)));

// 2. Пошук DOM-елементів
const sensorList = document.querySelector(".sensor-list");
const districtFilter = document.querySelector("#district-filter");
const criticalFilter = document.querySelector("#critical-filter");

function createSensorCard(sensor) {
    const status = sensor.getStatus();
    
    const card = document.createElement("article");
    card.classList.add("sensor-card");
    card.classList.add(`sensor-card--${status}`);

    const title = document.createElement("h3");
    title.textContent = sensor.id;

    const district = document.createElement("p");
    district.textContent = `Район: ${sensor.district}`;

    const location = document.createElement("p");
    location.textContent = `Локація: ${sensor.location}`;

    const level = document.createElement("p");
    level.textContent = `Рівень шуму: ${sensor.noiseLevel} дБ`;

    const statusText = document.createElement("p");
    const statusLabels = { normal: 'Норма', warning: 'Попередження', critical: 'Критичний' };
    statusText.textContent = `Статус: ${statusLabels[status]}`;

    card.append(title, district, location, level, statusText);
    return card;
}

// 4. Відображення масиву сенсорів
function renderSensors(sensorArray) {
    sensorList.replaceChildren();

    if (sensorArray.length === 0) {
        sensorList.innerHTML = "<p>Сенсорів за вашими фільтрами не знайдено.</p>";
        return;
    }

    sensorArray.forEach((sensor) => {
        const card = createSensorCard(sensor);
        sensorList.append(card);
    });
}

// 5. Логіка фільтрації
function applyFilters() {
    const selectedDistrict = districtFilter.value;
    const criticalOnly = criticalFilter.checked;

    const filteredSensors = system.sensors.filter((sensor) => {
        const matchesDistrict = selectedDistrict === "all" || sensor.district === selectedDistrict;
        const matchesStatus = !criticalOnly || sensor.getStatus() === "critical";
        return matchesDistrict && matchesStatus;
    });

    renderSensors(filteredSensors);
}

renderSensors(system.sensors);

districtFilter.addEventListener("change", applyFilters);
criticalFilter.addEventListener("change", applyFilters);
