
import { getPlants } from "./api.js";
import { displayPlants } from "./methods.js";
import { checkFormValidity } from "./form.js";
import { renderPlants } from "./methods.js";
import { updateDashboardStats } from "./methods.js";
import { filterPlants } from "./api.js";
import { renderStatistics } from "./statistics.js";
import { displayNotifications } from "./methods.js";


async function main() {
    const plantsTableBody = document.getElementById("plantsTableBody");
    const emptyMessage = document.getElementById("emptyMessage");
    try {
        console.log("FloraDesk application démarrée 🌱");

        const plants = await getPlants();

        const currentPage = window.location.pathname;

        if (currentPage.includes("index.html")) {
            displayNotifications(plants);
            updateDashboardStats(plants);
            displayPlants(plants);
            
        }

        else if (currentPage.includes("inventaire.html")) {
            renderPlants(plants);
        }

        else if (currentPage.includes("statistiques.html")) {
            console.log("karim")
            renderStatistics(plants);
        }

    } catch (error) {
        console.error("Erreur lors du démarrage :", error);

        if (plantsTableBody) {
            plantsTableBody.innerHTML = "";
        }

        if (emptyMessage) {
            emptyMessage.textContent =
                "Impossible de charger les plantes.";
            emptyMessage.style.display = "block";
        }
    }
}

main();




// document.getElementById("plantsTableBody")
//     .addEventListener("click", (e) => {

//         const button = e.target.closest(".btn-details");

//         if (!button) return;

//         const id = button.dataset.id;

//         window.location.href = `details.html?id=${id}`;
//     });




const menuToggle = document.getElementById("menuToggle");
const closeSidebar = document.getElementById("closeSidebar");
const sidebar = document.getElementById("sidebar");
const sidebarOverlay = document.getElementById("sidebarOverlay");

function openSidebar() {
    sidebar.classList.add("active");
    sidebarOverlay.classList.add("active");
}

function closeSidebarMenu() {
    sidebar.classList.remove("active");
    sidebarOverlay.classList.remove("active");
}

menuToggle.addEventListener("click", openSidebar);
closeSidebar.addEventListener("click", closeSidebarMenu);
sidebarOverlay.addEventListener("click", closeSidebarMenu);



const modal = document.getElementById("plantModal");
const openModalBtn = document.getElementById("addPlantBtn");
const closeModalBtn = document.getElementById("closeModal");
const cancelModalBtn = document.getElementById("cancelModal");

const form = document.getElementById("plantForm");
const submitBtn = document.getElementById("submitBtn");
const modalTitle = document.getElementById("modalTitle");

// Ouvrir le modal pour ajouter
function openAddModal() {
    form.reset();

    document.getElementById("plantId").value = "";

    modalTitle.textContent = "Ajouter une plante";
    submitBtn.textContent = "Enregistrer";

    modal.classList.add("active");
    checkFormValidity();
}

// Ouvrir le modal pour modifier
export function openEditModal(plant) {
    form.reset();

    document.getElementById("plantId").value = plant.id;
    document.getElementById("name").value = plant.name;
    document.getElementById("scientificName").value = plant.scientificName;
    document.getElementById("category").value = plant.category;
    document.getElementById("exposition").value = plant.exposition;
    document.getElementById("watering").value = plant.watering;
    document.getElementById("price").value = plant.price;
    document.getElementById("quantity").value = plant.quantity;
    document.getElementById("image").value = plant.image;

    
    modalTitle.textContent = "Modifier une plante";
    submitBtn.textContent = "Enregistrer les modifications";

    modal.classList.add("active");
    checkFormValidity();
}

// Fermer le modal
function closeModal() {
    modal.classList.remove("active");
    form.reset();
    submitBtn.disabled = true;
}



//Fermer en cliquant sur l'overlay
modal.addEventListener("click", (e) => {
    if (e.target === modal) {
        closeModal();
    }
});



//Events
openModalBtn.addEventListener("click", openAddModal);
closeModalBtn.addEventListener("click", closeModal);
cancelModalBtn.addEventListener("click", closeModal);


const searchInput = document.querySelector("#searchInput");
const categorySelect = document.querySelector("#categoryFilter");
const sortSelect = document.querySelector("#sortSelect");

// État des filtres
const state = {
    search: "",
    category: "",
    sortBy: ""
};

// Appliquer les filtres
const applyFilters = async () => {
    try {
        let sortBy = "";
        let order = "asc";

        if (state.sortBy) {
            [sortBy, order] = state.sortBy.split("-");
        }

        const plants = await filterPlants(
            state.search,
            state.category,
            sortBy,
            order
        );
        const currentPage = window.location.pathname;

        if (currentPage.includes("index.html")) {
            displayPlants(plants);
            
        }

        else if (currentPage.includes("inventaire.html")) {
            renderPlants(plants);
        }
        // displayPlants(plants);

    } catch (error) {
        console.error(error);
        displayPlants(error.message);
    }
};

// Recherche
searchInput.addEventListener("input", (e) => {
    state.search = e.target.value.trim();
    applyFilters();
});

// Filtrage par catégorie
categorySelect.addEventListener("change", (e) => {
    state.category = e.target.value;
    applyFilters();
});

// Tri
sortSelect.addEventListener("change", (e) => {
    state.sortBy = e.target.value;
    applyFilters();
});


