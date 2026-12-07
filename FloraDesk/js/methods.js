
// async function getPlants() {
//     try {
//         const response = await fetch("http://localhost:3000/plants");

//         if (!response.ok) {
//             throw new Error("Erreur lors du chargement des plantes");
//         }

//         const plants = await response.json();

//         displayPlants(plants);

//     } catch (error) {
//         console.error(error);
//         plantsTableBody.innerHTML = "";
//         emptyMessage.textContent = "Impossible de charger les plantes.";
//         emptyMessage.style.display = "block";
//     }
// }

export function displayPlants(plants) {
    const plantsTableBody = document.getElementById("plantsTableBody");
    const emptyMessage = document.getElementById("emptyMessage");
    plantsTableBody.innerHTML = "";

    if (plants.length === 0) {
        emptyMessage.style.display = "block";
        return;
    }

    emptyMessage.style.display = "none";

    plants.forEach(plant => {

        const status = plant.quantity > 0
            ? `<span class="status available">Disponible</span>`
            : `<span class="status unavailable">Épuisé</span>`;

        plantsTableBody.innerHTML += `
            <tr>
                <td>
                    <div class="plant-info">
                        <img src="${plant.image}" alt="${plant.name}">
                        <span>${plant.name}</span>
                    </div>
                </td>

                <td>${plant.category}</td>

                <td>${plant.price} DH</td>

                <td>${plant.quantity}</td>

                <td>${status}</td>

                <td>
                    <button class="btn-edit" data-id="${plant.id}">
                        <i class="fa-solid fa-pen-to-square"></i>
                        Modifier
                    </button>

                    <button class="btn-delete" data-id="${plant.id}">
                        <i class="fa-solid fa-trash"></i>
                        Supprimer
                    </button>
                </td>
            </tr>
        `;
    });
}

export function renderPlants(plants) {
    const container = document.getElementById("plantsCards");
    const emptyMessage = document.getElementById("emptyMessage");

    container.innerHTML = "";

    if (plants.length === 0) {
        emptyMessage.style.display = "block";
        return;
    }

    emptyMessage.style.display = "none";

    plants.forEach(plant => {
        let status = "";
        let statusClass = "";

        if (plant.quantity === 0) {
            status = "Rupture de stock";
            statusClass = "status-out";
        } else if (plant.quantity <= 5) {
            status = "Stock faible";
            statusClass = "status-low";
        } else {
            status = "Disponible";
            statusClass = "status-available";
        }
        let isCriticalStock = plant.quantity < 5;
        container.innerHTML += `
        
        <article class="plant-card">

            <div class="plant-image-wrapper">

                <img src="${plant.image}"
                    alt="${plant.name}"
                    class="plant-image">

                <span class="plant-category-badge">
                    ${plant.category}
                </span>

                ${isCriticalStock ? `
                    <span class="critical-badge">
                        <span class="critical-dot"></span>
                        Stock critique
                    </span>
                ` : ""}

            </div>

            <div class="plant-content">

                <div>
                    <h3 class="plant-name">${plant.name}</h3>

                    <p class="plant-scientific-name">
                        ${plant.scientificName}
                    </p>

                    <div class="plant-exposure">
                        <i class="fa-solid fa-sun"></i>
                        <span>
                            Exposition :
                            <strong>${plant.exposition}</strong>
                        </span>
                    </div>
                </div>

                <div class="plant-footer">

                    <div>
                        <span class="plant-price">
                            ${plant.price}
                            <span>DH</span>
                        </span>

                        <span class="plant-stock">
                            <span class="plant-stock-dot"></span>
                            ${plant.quantity} unités en stock
                        </span>
                    </div>

                    <div class="plant-actions">

                        <button type="button"
                            class="plant-action-btn edit-btn"
                            data-id="${plant.id}"
                            aria-label="Modifier">
                            <i class="fa-solid fa-pen"></i>
                        </button>

                        <button type="button"
                            class="plant-action-btn delete delete-btn"
                            data-id="${plant.id}"
                            aria-label="Supprimer">
                            <i class="fa-solid fa-trash"></i>
                        </button>

                    </div>

                </div>

            </div>

        </article>

        `;
    });
}

/* =====================================
   DASHBOARD STATISTICS
===================================== */

export function updateDashboardStats(plants) {

    // 1. Total references
    const totalReferences = plants.length;

    // 2. Total quantity
    const totalQuantity = plants.reduce((total, plant) => {
        return total + Number(plant.quantity || 0);
    }, 0);

    // 3. Total stock value
    const totalValue = plants.reduce((total, plant) => {
        return total + (
            Number(plant.price || 0) *
            Number(plant.quantity || 0)
        );
    }, 0);

    // 4. Critical stock
    const criticalPlants = plants.filter(plant => {
        return Number(plant.quantity) <= 5;
    });

    const criticalStock = criticalPlants.length;

    // Display statistics
    document.getElementById("totalReferences").textContent =
        totalReferences;

    document.getElementById("totalQuantity").textContent =
        totalQuantity;

    document.getElementById("totalValue").textContent =
        totalValue.toLocaleString("fr-FR") + " DH";

    document.getElementById("criticalStock").textContent =
        criticalStock;
}


const notificationList = document.getElementById("notificationList");
const notificationCount = document.getElementById("notificationCount");

// Afficher les plantes avec un stock critique
export function displayNotifications(plants) {

    const criticalPlants = plants.filter(plant =>
        Number(plant.quantity) <= 5
    );

    notificationCount.textContent = criticalPlants.length;

    notificationList.innerHTML = "";

    if (criticalPlants.length === 0) {
        notificationList.innerHTML = `
            <p class="notification-empty">
                <i class="fa-solid fa-circle-check"></i>
                Aucun stock critique.
            </p>
        `;
        return;
    }

    criticalPlants.forEach(plant => {

        const item = document.createElement("div");
        item.className = "notification-item";

        const name = document.createElement("span");
        name.textContent = plant.name;

        const quantity = document.createElement("strong");
        quantity.textContent = `${plant.quantity} restant(s)`;

        item.append(name, quantity);
        notificationList.appendChild(item);
    });
}

import { filterPlants } from "./api.js";


// État des filtres
export const state = {
    search: "",
    category: "",
    sortBy: "",
    page: 1,
    limit: 12,
    totalPages: 1
};

// Appliquer les filtres
export const applyFilters = async () => {
    try {
        let sortBy = "";
        let order = "asc";

        if (state.sortBy) {
            [sortBy, order] = state.sortBy.split("-");
        }

        const result = await filterPlants(
            state.search,
            state.category,
            sortBy,
            order,
            state.page,
            state.limit
        );

        // Récupérer les plantes
        displayPlants(result.plants);

        // Calculer le nombre de pages
        state.totalPages = Math.ceil(
            result.total / state.limit
        );

        // Afficher pagination
        displayPagination();

    } catch (error) {
        console.error(error);
        // showPlantsError(error.message);
    }
};

const displayPagination = () => {
    const pagination = document.querySelector("#pagination");

    pagination.innerHTML = "";

    if (state.totalPages <= 1) {
        return;
    }

    // Bouton précédent
    const prevButton = document.createElement("button");

    prevButton.textContent = "Précédent";
    prevButton.disabled = state.page === 1;

    prevButton.addEventListener("click", () => {
        state.page--;
        applyFilters();
    });

    pagination.appendChild(prevButton);

    // Numéros des pages
    for (let i = 1; i <= state.totalPages; i++) {

        const button = document.createElement("button");

        button.textContent = i;

        if (i === state.page) {
            button.classList.add("active");
        }

        button.addEventListener("click", () => {
            state.page = i;
            applyFilters();
        });

        pagination.appendChild(button);
    }

    // Bouton suivant
    const nextButton = document.createElement("button");

    nextButton.textContent = "Suivant";
    nextButton.disabled = state.page === state.totalPages;

    nextButton.addEventListener("click", () => {
        state.page++;
        applyFilters();
    });

    pagination.appendChild(nextButton);
};