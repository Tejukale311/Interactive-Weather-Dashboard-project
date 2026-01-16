// Main entry point

import { initDomReferences, renderWeatherList } from "./domUpdateModule.js";
import { initEventHandlers, setCurrentUnit } from "./eventHandlingModule.js";
import { allCitiesWeather } from "./weatherModule.js";
import { loadFromStorage } from "./storageModule.js";

window.addEventListener("DOMContentLoaded", () => {
    initDomReferences();

    // Load existing data from localStorage
    const stored = loadFromStorage();
    if (Array.isArray(stored)) {
        stored.forEach(item => allCitiesWeather.push(item));
    }

    setCurrentUnit("C");
    renderWeatherList(allCitiesWeather, "C");

    initEventHandlers();
});
