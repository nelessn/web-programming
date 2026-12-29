export type SensorStatus = 'active' | 'inactive' | 'maintenance';

export interface Sensor {
    _id: string;
    id?: string;
    name: string;
    location: string;
    district?: string;
    status: SensorStatus;
    batteryLevel: number;
    noiseLevel: number;
    isOnline: boolean;
    createdAt?: string;
    updatedAt?: string;
}

export interface SensorPayload {
    name: string;
    location: string;
    district?: string;
    status: SensorStatus;
    batteryLevel: number;
    noiseLevel: number;
    isOnline: boolean;
}

export interface SensorSearchResponse {
    data: Sensor[];
    pagination: {
        page: number;
        limit: number;
        total: number;
        totalPages: number;
    };
}

export interface SensorSummary {
    total: number;
    active: number;
    inactive: number;
    lowBattery: number;
    avgBattery: number | null;
    avgNoise: number | null;
    maxNoise: number | null;
}

export interface SensorQuery {
    search?: string;
    status?: SensorStatus | '';
    sort?: 'name' | 'location' | 'batteryLevel' | 'noiseLevel' | 'createdAt';
    order?: 'asc' | 'desc';
    page?: number;
    limit?: number;
}
