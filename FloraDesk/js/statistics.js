
const CRITICAL_LIMIT = 5;

export function renderStatistics(plants) {
    // تحويل القيم إلى أرقام
    const getQuantity = plant => Number(plant.quantity) || 0;
    const getPrice = plant => Number(plant.price) || 0;

    // KPIs
    const totalReferences = plants.length;

    const totalQuantity = plants.reduce((total, plant) => {
        return total + getQuantity(plant);
    }, 0);

    const totalValue = plants.reduce((total, plant) => {
        return total + getPrice(plant) * getQuantity(plant);
    }, 0);

    // État du stock
    const criticalPlants = plants.filter(plant => {
        const quantity = getQuantity(plant);
        return quantity > 0 && quantity <= CRITICAL_LIMIT;
    });

    const availablePlants = plants.filter(plant => {
        return getQuantity(plant) > CRITICAL_LIMIT;
    });

    const outOfStockPlants = plants.filter(plant => {
        return getQuantity(plant) <= 0;
    });

    // Afficher les KPIs
    document.getElementById("totalReferences").textContent = totalReferences;
    document.getElementById("totalQuantity").textContent = totalQuantity;

    document.getElementById("totalValue").textContent =
        totalValue.toLocaleString("fr-FR", {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2
        }) + " DH";

    document.getElementById("criticalStock").textContent =
        criticalPlants.length;

    // Afficher l'état du stock
    document.getElementById("availableStock").textContent =
        availablePlants.length;

    document.getElementById("criticalCount").textContent =
        criticalPlants.length;

    document.getElementById("outOfStock").textContent =
        outOfStockPlants.length;

    // Répartition par catégorie
    renderCategoryStatistics(plants);
}

function renderCategoryStatistics(plants) {
    const container = document.getElementById("categoryStatistics");

    if (!container) return;

    if (plants.length === 0) {
        container.innerHTML = "<p>Aucune plante enregistrée.</p>";
        return;
    }

    // Compter les plantes par catégorie
    const categories = plants.reduce((result, plant) => {
        const category = plant.category?.trim() || "Non classée";

        result[category] = (result[category] || 0) + 1;

        return result;
    }, {});

    const colors = [
        "green-progress",
        "blue-progress",
        "orange-progress"
    ];

    container.innerHTML = Object.entries(categories)
        .map(([category, count], index) => {
            const percentage = Math.round(
                (count / plants.length) * 100
            );

            const safeCategory = category.replace(/[&<>"']/g, char => ({
                "&": "&amp;",
                "<": "&lt;",
                ">": "&gt;",
                '"': "&quot;",
                "'": "&#039;"
            })[char]);

            return `
                <div class="category-item">
                    <div class="category-info">
                        <span>${safeCategory}</span>
                        <strong>${percentage}%</strong>
                    </div>

                    <div class="progress-bar">
                        <div
                            class="progress ${colors[index % colors.length]}"
                            style="width: ${percentage}%">
                        </div>
                    </div>
                </div>
            `;
        })
        .join("");
}
