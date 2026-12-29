import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';

import { SensorService } from '../../services/sensor.service';

@Component({
    selector: 'app-settings',
    imports: [FormsModule],
    templateUrl: './settings.component.html',
    styleUrl: './settings.component.css',
})
export class SettingsComponent {
    private readonly sensorService = inject(SensorService);

    private readonly current = this.sensorService.settings();

    warningThresholdDb = current.warningThresholdDb;
    criticalThresholdDb = current.criticalThresholdDb;
    autoRefreshSec = current.autoRefreshSec;

    readonly saved = signal(false);

    save(): void {
        this.sensorService.updateSettings({
            warningThresholdDb: Number(this.warningThresholdDb),
            criticalThresholdDb: Number(this.criticalThresholdDb),
            autoRefreshSec: Number(this.autoRefreshSec),
        });
        this.saved.set(true);
    }
}
