export type SensorStatus = 'active' | 'inactive';

export interface Sensor {
    id: number;
    name: string;
    district: string;
    noiseLevel: number;
    status: SensorStatus;
}

export interface NoiseSettings {
    warningThresholdDb: number;
    criticalThresholdDb: number;
    autoRefreshSec: number;
}
