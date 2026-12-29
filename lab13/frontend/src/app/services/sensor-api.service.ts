import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';

import { environment } from '../../environments/environment';
import {
    Sensor,
    SensorPayload,
    SensorQuery,
    SensorSearchResponse,
    SensorSummary
} from '../models/sensor';

@Injectable({ providedIn: 'root' })
export class SensorApiService {
    private readonly http = inject(HttpClient);
    private readonly baseUrl = environment.apiUrl;

    searchSensors(query: SensorQuery): Observable<SensorSearchResponse> {
        let params = new HttpParams();
        if (query.search?.trim()) {
            params = params.set('search', query.search.trim());
        }
        if (query.status) {
            params = params.set('status', query.status);
        }
        if (query.sort) {
            params = params.set('sort', query.sort);
        }
        if (query.order) {
            params = params.set('order', query.order);
        }
        if (query.page) {
            params = params.set('page', String(query.page));
        }
        if (query.limit) {
            params = params.set('limit', String(query.limit));
        }
        return this.http.get<SensorSearchResponse>(`${this.baseUrl}/search`, { params });
    }

    getSummary(): Observable<SensorSummary> {
        return this.http.get<SensorSummary>(`${this.baseUrl}/statistics/summary`);
    }

    createSensor(payload: SensorPayload): Observable<Sensor> {
        return this.http.post<Sensor>(this.baseUrl, payload);
    }

    updateSensor(id: string, payload: Partial<SensorPayload>): Observable<Sensor> {
        return this.http.patch<Sensor>(`${this.baseUrl}/${id}`, payload);
    }

    deleteSensor(id: string): Observable<void> {
        return this.http.delete<void>(`${this.baseUrl}/${id}`);
    }
}
