// localStorage operations

const STORAGE_KEY = "weatherCities";

export function saveToStorage(allCitiesWeather) {
    try {
        const json = JSON.stringify(allCitiesWeather);
        localStorage.setItem(STORAGE_KEY, json);
    } catch (e) {
        console.log("Error saving to localStorage", e);
    }
}

export function loadFromStorage() {
    try {
        const json = localStorage.getItem(STORAGE_KEY);
        if (!json) return [];
        return JSON.parse(json);
    } catch (e) {
        console.log("Error reading from localStorage", e);
        return [];
    }
}

export function clearStorage() {
    localStorage.removeItem(STORAGE_KEY);
}
