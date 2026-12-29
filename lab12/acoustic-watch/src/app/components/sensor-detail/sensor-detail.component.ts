import { Component, computed, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';

import { SensorService } from '../../services/sensor.service';

@Component({
    selector: 'app-sensor-detail',
    imports: [RouterLink],
    templateUrl: './sensor-detail.component.html',
    styleUrl: './sensor-detail.component.css',
})
export class SensorDetailComponent {
    private readonly sensorService = inject(SensorService);

    readonly id = input<string>();

    readonly sensor = computed(() => {
        const rawId = this.id();
        const numericId = rawId ? Number(rawId) : NaN;
        if (Number.isNaN(numericId)) {
            return undefined;
        }
        return this.sensorService.getSensorById(numericId);
    });

    toggleStatus(): void {
        const current = this.sensor();
        if (current) {
            this.sensorService.toggleStatus(current.id);
        }
    }
}
