const DEVICE_ID_KEY = "glodvaka:device-id";
const DEVICE_NAME_KEY = "glodvaka:device-name";

export interface DeviceIdentity {
    readonly id: string;
    readonly name: string | null;
}

export function getDeviceIdentity(): DeviceIdentity {
    let id = localStorage.getItem(DEVICE_ID_KEY);

    if (!id) {
        id = crypto.randomUUID();
        localStorage.setItem(DEVICE_ID_KEY, id);
    }

    return {
        id,
        name: localStorage.getItem(DEVICE_NAME_KEY),
    };
}

export function setDeviceName(name: string): void {
    const normalized = name.trim();

    if (!normalized) {
        localStorage.removeItem(DEVICE_NAME_KEY);
        return;
    }

    if (new TextEncoder().encode(normalized).length > 128) {
        throw new Error("Device name is too long.");
    }

    localStorage.setItem(DEVICE_NAME_KEY, normalized);
}