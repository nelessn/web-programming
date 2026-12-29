import { CommonModule } from '@angular/common';
import { Component, OnInit, inject, signal } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';

import { Sensor, SensorPayload, SensorStatus, SensorSummary } from '../models/sensor';
import { SensorApiService } from '../services/sensor-api.service';

@Component({
    selector: 'app-sensors',
    standalone: true,
    imports: [CommonModule, FormsModule],
    templateUrl: './sensors.component.html',
    styleUrl: './sensors.component.css'
})
export class SensorsComponent implements OnInit {
    private readonly api = inject(SensorApiService);

    readonly sensors = signal<Sensor[]>([]);
    readonly totalFound = signal(0);
    readonly summary = signal<SensorSummary | null>(null);
    readonly loading = signal(false);
    readonly error = signal<string | null>(null);
    readonly editingId = signal<string | null>(null);

    searchQuery = '';
    statusFilter: SensorStatus | '' = '';
    sortField: 'createdAt' | 'batteryLevel' | 'noiseLevel' | 'name' = 'createdAt';
    sortOrder: 'asc' | 'desc' = 'desc';

    form: SensorPayload = this.emptyForm();

    ngOnInit(): void {
        this.refreshAll();
    }

    emptyForm(): SensorPayload {
        return {
            name: '',
            location: '',
            district: '',
            status: 'active',
            batteryLevel: 100,
            noiseLevel: 45,
            isOnline: true
        };
    }

    refreshAll(): void {
        this.loadSensors();
        this.loadSummary();
    }

    loadSensors(): void {
        this.loading.set(true);
        this.error.set(null);
        this.api.searchSensors({
            search: this.searchQuery,
            status: this.statusFilter,
            sort: this.sortField,
            order: this.sortOrder,
            page: 1,
            limit: 100
        }).subscribe({
            next: (res) => {
                this.sensors.set(res.data);
                this.totalFound.set(res.pagination.total);
                this.loading.set(false);
            },
            error: (err) => {
                this.error.set(this.formatError(err));
                this.loading.set(false);
            }
        });
    }

    loadSummary(): void {
        this.api.getSummary().subscribe({
            next: (res) => this.summary.set(res),
            error: () => this.summary.set(null)
        });
    }

    applyFilters(): void {
        this.loadSensors();
    }

    resetFilters(): void {
        this.searchQuery = '';
        this.statusFilter = '';
        this.sortField = 'createdAt';
        this.sortOrder = 'desc';
        this.loadSensors();
    }

    submitForm(ngForm: NgForm): void {
        if (ngForm.invalid) {
            return;
        }
        const payload: SensorPayload = {
            name: this.form.name.trim(),
            location: this.form.location.trim(),
            district: this.form.district?.trim() || undefined,
            status: this.form.status,
            batteryLevel: Number(this.form.batteryLevel),
            noiseLevel: Number(this.form.noiseLevel),
            isOnline: Boolean(this.form.isOnline)
        };

        this.error.set(null);
        const editId = this.editingId();
        const request$ = editId
            ? this.api.updateSensor(editId, payload)
            : this.api.createSensor(payload);

        request$.subscribe({
            next: () => {
                this.cancelEdit();
                this.refreshAll();
            },
            error: (err) => this.error.set(this.formatError(err))
        });
    }

    startEdit(sensor: Sensor): void {
        this.editingId.set(sensor._id);
        this.form = {
            name: sensor.name,
            location: sensor.location,
            district: sensor.district ?? '',
            status: sensor.status,
            batteryLevel: sensor.batteryLevel,
            noiseLevel: sensor.noiseLevel,
            isOnline: sensor.isOnline
        };
    }

    cancelEdit(): void {
        this.editingId.set(null);
        this.form = this.emptyForm();
    }

    deleteSensor(sensor: Sensor): void {
        const ok = window.confirm(`Видалити датчик "${sensor.name}"?`);
        if (!ok) {
            return;
        }
        this.error.set(null);
        this.api.deleteSensor(sensor._id).subscribe({
            next: () => {
                if (this.editingId() === sensor._id) {
                    this.cancelEdit();
                }
                this.refreshAll();
            },
            error: (err) => this.error.set(this.formatError(err))
        });
    }

    private formatError(err: { error?: { error?: string }; status?: number }): string {
        if (err.status === 0) {
            return 'Немає зв’язку з сервером. Перевірте, чи запущено backend та налаштовано CORS.';
        }
        return err.error?.error || `Помилка запиту (${err.status ?? 'невідомо'}).`;
    }
}
