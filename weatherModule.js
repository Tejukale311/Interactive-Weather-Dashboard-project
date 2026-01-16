// Handles weather data objects and array

export let allCitiesWeather = [];

// Always store temperature in Celsius
export function createWeatherObject(city, temperatureCelsius, condition) {
    return {
        city: city,
        temperature: temperatureCelsius,
        condition: condition,
        unit: "C"
    };
}

export function addCityWeather(weatherObj) {
    allCitiesWeather.push(weatherObj); // duplicates allowed
}

export function clearAllWeather() {
    allCitiesWeather = [];
}
