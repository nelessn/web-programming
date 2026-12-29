import { Component, computed, inject } from '@angular/core';
import { RouterLink } from '@angular/router';

import { SensorService } from '../../services/sensor.service';

@Component({
    selector: 'app-analytics',
    imports: [RouterLink],
    templateUrl: './analytics.component.html',
    styleUrl: './analytics.component.css',
})
export class AnalyticsComponent {
    private readonly sensorService = inject(SensorService);

    readonly sensors = this.sensorService.sensors;
    readonly settings = this.sensorService.settings;
    readonly averageNoise = this.sensorService.averageNoise;

    readonly exceedingSensors = computed(() => {
        const threshold = this.settings().warningThresholdDb;
        return this.sensors().filter((s) => s.noiseLevel >= threshold);
    });
}
