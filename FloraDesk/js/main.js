
import { getPlants } from "./api.js";
import { displayPlants } from "./plants.js";

const plantsTableBody = document.getElementById("plantsTableBody");
const emptyMessage = document.getElementById("emptyMessage");
async function main() {
    try {
        console.log("FloraDesk application démarrée 🌱");
        const plants = await getPlants();
        displayPlants(plants);
    } catch (error) {
        console.error(error);
        plantsTableBody.innerHTML = "";
        emptyMessage.textContent = "Impossible de charger les plantes.";
        emptyMessage.style.display = "block";
    }
}

await main();