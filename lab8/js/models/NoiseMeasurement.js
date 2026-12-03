'use strict';

export class NoiseMeasurement {
    constructor(value, measuredAt = new Date()) {
        if (!NoiseMeasurement.isValidValue(value)) {
            throw new Error(`Некоректне значення вимірювання: ${value}`);
        }
        this.value = value;
        this.measuredAt = measuredAt;
    }

    static isValidValue(value) {
        return Number.isFinite(value) && value >= 0 && value <= 200;
    }

    toString() {
        return `${this.value} dB`;
    }
}
