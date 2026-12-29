import { Injectable, computed, signal } from '@angular/core';

import { NoiseSettings, Sensor } from '../models/sensor';

const INITIAL_SENSORS: Sensor[] = [
    { id: 1, name: 'AW-LVC-01', district: 'Личаківський', noiseLevel: 64, status: 'active' },
    { id: 2, name: 'AW-GAL-02', district: 'Галицький', noiseLevel: 72, status: 'active' },
    { id: 3, name: 'AW-FRK-03', district: 'Франківський', noiseLevel: 51, status: 'inactive' },
];

@Injectable({ providedIn: 'root' })
export class SensorService {
    private readonly sensorsSignal = signal<Sensor[]>(INITIAL_SENSORS);
    private readonly settingsSignal = signal<NoiseSettings>({
        warningThresholdDb: 65,
        criticalThresholdDb: 80,
        autoRefreshSec: 15,
    });

    readonly sensors = this.sensorsSignal.asReadonly();
    readonly settings = this.settingsSignal.asReadonly();

    readonly activeCount = computed(
        () => this.sensorsSignal().filter((s) => s.status === 'active').length,
    );

    readonly averageNoise = computed(() => {
        const list = this.sensorsSignal();
        if (list.length === 0) {
            return 0;
        }
        const sum = list.reduce((acc, s) => acc + s.noiseLevel, 0);
        return Math.round((sum / list.length) * 10) / 10;
    });

    getSensorById(id: number): Sensor | undefined {
        return this.sensorsSignal().find((s) => s.id === id);
    }

    addSensor(name: string, district: string, noiseLevel: number): void {
        const trimmedName = name.trim();
        const trimmedDistrict = district.trim();
        if (!trimmedName || !trimmedDistrict || Number.isNaN(noiseLevel)) {
            return;
        }
        const nextId =
            this.sensorsSignal().reduce((max, s) => (s.id > max ? s.id : max), 0) + 1;

        this.sensorsSignal.update((list) => [
            ...list,
            {
                id: nextId,
                name: trimmedName,
                district: trimmedDistrict,
                noiseLevel,
                status: 'active',
            },
        ]);
    }

    toggleStatus(id: number): void {
        this.sensorsSignal.update((list) =>
            list.map((s) =>
                s.id === id
                    ? { ...s, status: s.status === 'active' ? 'inactive' : 'active' }
                    : s,
            ),
        );
    }

    deleteSensor(id: number): void {
        this.sensorsSignal.update((list) => list.filter((s) => s.id !== id));
    }

    updateSettings(next: NoiseSettings): void {
        this.settingsSignal.set({ ...next });
    }
}
