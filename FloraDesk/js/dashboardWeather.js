
import { searchCity, getWeather } from "./api.js";

// Elements HTML
const weatherCity = document.getElementById("weatherCity");
const weatherDescription = document.getElementById("weatherDescription");

const temperature = document.getElementById("temperature");
const humidity = document.getElementById("humidity");
const wind = document.getElementById("wind");

const weatherIcon = document.querySelector(".weather-icon");

// Traduction météo
function getWeatherDescription(code) {
    const descriptions = {
        0: "Ciel dégagé",
        1: "Principalement dégagé",
        2: "Partiellement nuageux",
        3: "Couvert",
        45: "Brouillard",
        48: "Brouillard givrant",
        51: "Bruine légère",
        53: "Bruine modérée",
        55: "Bruine dense",
        61: "Pluie légère",
        63: "Pluie modérée",
        65: "Forte pluie",
        71: "Neige légère",
        73: "Neige modérée",
        75: "Forte neige",
        80: "Averses légères",
        81: "Averses modérées",
        82: "Fortes averses",
        95: "Orage",
        96: "Orage avec grêle",
        99: "Orage violent"
    };

    return descriptions[code] || "Conditions variables";
}

// Modifier l'icône selon la météo


function updateWeatherIcon(code, isDay, cloudCover) {

    let icon;

    if (code >= 95) {
        icon = "fa-cloud-bolt";
    } else if (code >= 71 && code <= 77) {
        icon = "fa-snowflake";
    } else if (code >= 51 && code <= 67 ||
               code >= 80 && code <= 82) {
        icon = isDay ? "fa-cloud-rain" : "fa-cloud-moon-rain";
    } else if (code === 45 || code === 48) {
        icon = "fa-smog";
    } else if (cloudCover <= 10) {
        icon = isDay ? "fa-sun" : "fa-moon";
    } else if (cloudCover <= 50) {
        icon = isDay ? "fa-cloud-sun" : "fa-cloud-moon";
    } else {
        icon = "fa-cloud";
    }

    weatherIcon.className =
        `fa-solid ${icon} weather-icon`;
}



// Charger la météo du Dashboard
async function loadDashboardWeather() {
    try {
        // Rechercher Safi
        const city = await searchCity("Safi");

        // Récupérer la météo
        const data = await getWeather(
            city.latitude,
            city.longitude
        );

        const current = data.current;
        


        // Afficher les données
        weatherCity.textContent = `${city.name}, Maroc`;

        temperature.textContent =
            `${Math.round(current.temperature_2m)}°C`;

        weatherDescription.textContent =
            getWeatherDescription(current.weather_code);

        humidity.textContent =
            `${current.relative_humidity_2m}%`;

        wind.textContent =
            `${current.wind_speed_10m} km/h`;

        // Actualiser l'icône
        updateWeatherIcon(
            current.weather_code,
            current.is_day,
            current.cloud_cover
        );

    } catch (error) {
        console.error("Erreur météo Dashboard :", error);

        weatherDescription.textContent =
            "Météo indisponible";

        temperature.textContent = "--°C";
        humidity.textContent = "--%";
        wind.textContent = "-- km/h";
    }
}

// Lancer la fonction
loadDashboardWeather();
