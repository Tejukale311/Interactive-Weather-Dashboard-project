// DOM manipulation: rendering the list

import { celsiusToFahrenheit } from "./conversionModule.js";

let weatherListElement = null;

export function initDomReferences() {
    weatherListElement = document.getElementById("weather-list");
}

export function renderWeatherList(allCitiesWeather, currentUnit) {
    if (!weatherListElement) return;

    weatherListElement.innerHTML = "";

    allCitiesWeather.forEach(cityData => {
        const li = document.createElement("li");

        let displayTemp = cityData.temperature;
        let unitSymbol = "C";

        if (currentUnit === "F") {
            displayTemp = celsiusToFahrenheit(cityData.temperature);
            unitSymbol = "F";
        }

        // Format: London 10°C Cloudy
        li.textContent = `${cityData.city} ${Math.round(displayTemp)}°${unitSymbol} ${cityData.condition}`;

        weatherListElement.appendChild(li);
    });
}
