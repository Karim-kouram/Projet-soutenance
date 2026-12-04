
import { searchCity, getWeather } from "./api.js";

// DOM Elements
const cityInput = document.getElementById("cityInput");
const searchButton = document.getElementById("searchCity");

const cityName = document.getElementById("cityName");
const weatherDate = document.getElementById("weatherDate");

const temperature = document.getElementById("temperature");
const description = document.getElementById("description");

const humidity = document.getElementById("humidity");
const wind = document.getElementById("wind");
const feelsLike = document.getElementById("feelsLike");

const weatherAdvice = document.getElementById("weatherAdvice");
const weatherError = document.getElementById("weatherError");

const weatherIcon = document.querySelector(".weather-main-icon");

// Loader
function setLoading(isLoading) {
    searchButton.disabled = isLoading;

    searchButton.innerHTML = isLoading
        ? `<i class="fa-solid fa-spinner fa-spin"></i> Chargement...`
        : `<i class="fa-solid fa-magnifying-glass"></i> Rechercher`;

    if (isLoading) {
        weatherError.textContent = "";
        description.textContent = "Chargement de la météo...";
    }
}

// Traduction des conditions météo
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

    return descriptions[code] || "Conditions météorologiques variables";
}

// Icône météo
function updateWeatherIcon(code) {
    let icon = "fa-cloud-sun";

    if (code === 0 || code === 1) {
        icon = "fa-sun";
    } else if (code === 2) {
        icon = "fa-cloud-sun";
    } else if (code === 3) {
        icon = "fa-cloud";
    } else if (code === 45 || code === 48) {
        icon = "fa-smog";
    } else if (code >= 51 && code <= 67) {
        icon = "fa-cloud-rain";
    } else if (code >= 71 && code <= 77) {
        icon = "fa-snowflake";
    } else if (code >= 80 && code <= 82) {
        icon = "fa-cloud-showers-heavy";
    } else if (code >= 95) {
        icon = "fa-cloud-bolt";
    }

    weatherIcon.className =
        `fa-solid ${icon} weather-main-icon`;
}

// Conseils d'entretien
function getPlantAdvice(current) {
    const {
        temperature: temp,
        precipitation,
        relative_humidity_2m: humidityValue
    } = current;

    if (precipitation >= 1) {
        return "Risque de pluie : réduisez l'arrosage extérieur pour éviter l'excès d'eau.";
    }

    if (temp >= 32) {
        return "Forte chaleur : surveillez l'hydratation de vos plantes et arrosez tôt le matin ou le soir.";
    }

    if (temp <= 5) {
        return "Température basse : protégez les plantes sensibles au froid.";
    }

    if (humidityValue < 35) {
        return "Air sec : surveillez l'humidité du sol et adaptez l'arrosage.";
    }

    if (humidityValue >= 80) {
        return "Humidité élevée : surveillez l'apparition de champignons et aérez vos cultures.";
    }

    return "Conditions favorables : maintenez un arrosage adapté aux besoins de vos plantes.";
}

// Afficher les données météo
function displayWeather(city, data) {
    const current = data.current;

    cityName.textContent = `${city.name}, ${city.country}`;
    temperature.textContent = `${Math.round(current.temperature_2m)}°C`;

    description.textContent = getWeatherDescription(
        current.weather_code
    );

    humidity.textContent =
        `${current.relative_humidity_2m}%`;

    wind.textContent =
        `${current.wind_speed_10m} km/h`;

    feelsLike.textContent =
        `${Math.round(current.apparent_temperature)}°C`;

    const date = new Date(current.time);

    weatherDate.textContent = date.toLocaleString("fr-FR", {
        weekday: "long",
        day: "numeric",
        month: "long",
        hour: "2-digit",
        minute: "2-digit"
    });

    weatherAdvice.textContent = getPlantAdvice(current);

    updateWeatherIcon(current.weather_code);

    // Afficher les précipitations si l'élément existe
    const precipitationElement =
        document.getElementById("precipitation");

    if (precipitationElement) {
        precipitationElement.textContent =
            `${current.precipitation} mm`;
    }
}

// Rechercher la météo
async function loadWeather(city) {
    if (!city || !city.trim()) {
        weatherError.textContent = "Veuillez saisir une ville.";
        return;
    }

    try {
        setLoading(true);

        // 1. Rechercher la ville
        const cityData = await searchCity(city.trim());

        // 2. Récupérer la météo
        const weatherData = await getWeather(
            cityData.latitude,
            cityData.longitude
        );

        // 3. Afficher les résultats
        displayWeather(cityData, weatherData);

    } catch (error) {
        console.error("Erreur météo :", error);

        weatherError.textContent =
            error.message || "Une erreur est survenue.";

        description.textContent = "Météo indisponible";

    } finally {
        setLoading(false);
    }
}

// Événement bouton
searchButton.addEventListener("click", () => {
    loadWeather(cityInput.value);
});

// Recherche avec Entrée
cityInput.addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
        loadWeather(cityInput.value);
    }
});

// Ville par défaut
loadWeather("Safi");
