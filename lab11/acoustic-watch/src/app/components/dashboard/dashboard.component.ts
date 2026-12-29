import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';

import { SensorService } from '../../services/sensor.service';

@Component({
    selector: 'app-dashboard',
    imports: [FormsModule, RouterLink],
    templateUrl: './dashboard.component.html',
    styleUrl: './dashboard.component.css',
})
export class DashboardComponent {
    private readonly sensorService = inject(SensorService);

    readonly sensors = this.sensorService.sensors;
    readonly activeCount = this.sensorService.activeCount;
    readonly averageNoise = this.sensorService.averageNoise;

    newName = '';
    newDistrict = '';
    newNoiseLevel: number | null = null;

    addSensor(): void {
        if (this.newNoiseLevel === null) {
            return;
        }
        this.sensorService.addSensor(this.newName, this.newDistrict, this.newNoiseLevel);
        this.newName = '';
        this.newDistrict = '';
        this.newNoiseLevel = null;
    }

    toggleStatus(id: number): void {
        this.sensorService.toggleStatus(id);
    }

    deleteSensor(id: number): void {
        this.sensorService.deleteSensor(id);
    }
}
