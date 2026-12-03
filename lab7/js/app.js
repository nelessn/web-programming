'use strict';

import { NoiseSensor } from './models/NoiseSensor.js';
import { MonitoringSystem } from './services/MonitoringSystem.js';

const API_URL = "https://6b1126791d9340df4e967969.mockapi.io/:endpoint";

const system = new MonitoringSystem();

// 2. Пошук DOM-елементів (з ЛР6)
const sensorList = document.querySelector(".sensor-list");
const districtFilter = document.querySelector("#district-filter");
const criticalFilter = document.querySelector("#critical-filter");

// 3. Створення картки сенсора (з ЛР6)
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
    location.textContent = `Локація/Назва: ${sensor.location}`;

    const level = document.createElement("p");
    level.textContent = `Рівень шуму: ${sensor.noiseLevel} дБ`;

    const statusText = document.createElement("p");
    const statusLabels = { normal: 'Норма', warning: 'Попередження', critical: 'Критичний' };
    statusText.textContent = `Статус: ${statusLabels[status]}`;

    card.append(title, district, location, level, statusText);
    return card;
}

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

// 6. ГОЛОВНА ФУНКЦІЯ ЛР7: Завантаження з API
async function loadSensors() {
    try {
        const response = await fetch(API_URL);
        
        if (!response.ok) {
            throw new Error(`HTTP error: ${response.status}`);
        }
        
        const data = await response.json();
        console.log("Дані з API:", data);

        data.forEach(item => {
            const sensor = NoiseSensor.fromObject({
                id: item.id,
                district: item.district,
                location: item.name || 'Невідома локація', 
                noiseLevel: item.noiseLevel
            });
            system.addSensor(sensor);
        });

        renderSensors(system.sensors);
        
        districtFilter.addEventListener("change", applyFilters);
        criticalFilter.addEventListener("change", applyFilters);

    } catch (error) {
        console.error("Не вдалося завантажити сенсори:", error);
        sensorList.innerHTML = "<p style='color: red;'>Не вдалося завантажити дані з API. Перевірте з'єднання.</p>";
    }
}

loadSensors();
