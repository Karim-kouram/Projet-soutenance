const BASE_URL = "http://localhost:3000";

// =====================================================
// REQUEST GENERIQUE
// =====================================================

export async function request(method, route, body = null) {
    try {
        const response = await fetch(`${BASE_URL}${route}`, {
            method: method,
            headers: {
                "Content-Type": "application/json"
            },
            ...(body !== null && {
                body: JSON.stringify(body)
            })
        });

        if (!response.ok) {
            throw new Error(`Erreur HTTP : ${response.status}`);
        }

        return await response.json();

    } catch (error) {
        console.error("Erreur request :", error);
        throw error;
    }
}


// =====================================================
// GET TOUTES LES CREATURES
// =====================================================

export async function getPlants() {
    return await request("GET", "/plants");
}


// =====================================================
// FILTRER PAR TYPE
// =====================================================

export async function FiltrerPlante(type) {
    const params = new URLSearchParams();

    if (type && type !== "Tous") {
        params.append("type", type);
    }

    return await request(
        "GET",
        `/plants?${params.toString()}`
    );
}


// =====================================================
// RECHERCHE + FILTRE
// =====================================================

export async function getPlante(name, type) {
    const params = new URLSearchParams();

    // Recherche par nom
    if (name) {
        params.append("q", name);
    }

    // Filtre par type
    if (type && type !== "Tous") {
        params.append("type", type);
    }

    return await request(
        "GET",
        `/plants?${params.toString()}`
    );
}


// =====================================================
// RECHERCHE + FILTRE + TRI
// =====================================================

export async function FiltrerApi(search, type, sort) {
    const params = new URLSearchParams();

    // Recherche
    if (search) {
        params.append("q", search);
    }

    // Filtre par type
    if (type && type !== "Tous") {
        params.append("type", type);
    }

    // Tri
    if (sort) {
        const [sortField, order] = sort.split("-");

        params.append("_sort", sortField);
        params.append("_order", order);
    }

    return await request(
        "GET",
        `/plants?${params.toString()}`
    );
}

// =====================================================
// GET UNE CREATURE PAR ID
// =====================================================

export async function getPlanteById(id) {
    return await request(
        "GET",
        `/plants/${id}`
    );
}


// =====================================================
// AJOUTER UNE CREATURE
// POST /creatures
// =====================================================

export async function ajouterPlante(data) {
    return await request(
        "POST",
        "/plants",
        data
    );
}

export async function modifierPlante(id, data) {
    return await request(
        "PUT",
        `/plants/${id}`,
        data
    );
}

export async function supprimerPlante(id) {
    return await request("DELETE", `/plants/${id}`);
}






const GEO_URL = "https://geocoding-api.open-meteo.com/v1/search";
const WEATHER_URL = "https://api.open-meteo.com/v1/forecast";

// Rechercher une ville
export async function searchCity(city) {
    const url = new URL(GEO_URL);

    url.searchParams.set("name", city);
    url.searchParams.set("count", "1");
    url.searchParams.set("language", "fr");
    url.searchParams.set("format", "json");
    url.searchParams.set("countryCode", "MA");

    const response = await fetch(url);

    if (!response.ok) {
        throw new Error("Erreur lors de la recherche de la ville.");
    }

    const data = await response.json();

    if (!data.results || data.results.length === 0) {
        throw new Error("Ville introuvable. Vérifiez le nom saisi.");
    }

    return data.results[0];
}

// Récupérer la météo par coordonnées
export async function getWeather(latitude, longitude) {
    const url = new URL(WEATHER_URL);

    url.searchParams.set(
        "latitude",
        latitude
    );

    url.searchParams.set(
        "longitude",
        longitude
    );

    url.searchParams.set(
        "current",
        "temperature_2m,relative_humidity_2m,apparent_temperature,precipitation,weather_code,wind_speed_10m,is_day,cloud_cover"
    );

    url.searchParams.set("timezone", "auto");

    const response = await fetch(url);

    if (!response.ok) {
        throw new Error("Impossible de récupérer les données météo.");
    }

    return await response.json();
}

export const filterPlants = async (
    search = "",
    category = "",
    sortBy = "",
    order = "asc",
    page = 1,
    limit = 12
) => {

    const params = new URLSearchParams();

    // Recherche
    if (search.trim()) {
        params.set("name_like", search.trim());
    }

    // Catégorie
    if (category) {
        params.set("category", category);
    }

    // Tri
    if (sortBy) {
        params.set("_sort", sortBy);
        params.set("_order", order);
    }

    // Pagination
    params.set("_page", page);
    params.set("_limit", limit);

    const response = await fetch(
        `http://localhost:3000/plants?${params}`
    );

    if (!response.ok) {
        throw new Error("Erreur lors du chargement des plantes");
    }

    const plants = await response.json();

    return {
        plants,
        total: Number(response.headers.get("X-Total-Count")) || 0
    };
};