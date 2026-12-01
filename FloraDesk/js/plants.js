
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

