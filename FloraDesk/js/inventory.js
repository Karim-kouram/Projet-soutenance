
import { getData, checkFormValidity } from "./form.js";
import { getPlanteById, getPlants, supprimerPlante } from "./api.js";
import { ajouterPlante } from "./api.js";
import { validateForm } from "./form.js";
import { modifierPlante } from "./api.js";
import { openEditModal } from "./main.js";
import { renderPlants } from "./methods.js";
const container = document.getElementById("plantsCards");

// supprission pour inventaire
container.addEventListener("click", async function (e) {
    const btnDelete = e.target.closest(".delete-btn");
    
    if (!btnDelete) return;

    const id = btnDelete.dataset.id;

    // Confirmation
    const confirmation = confirm(
        "Voulez-vous vraiment supprimer cette créature ?"
    );

    if (!confirmation) return;

    try {
        // État : envoi
        btnDelete.disabled = true;

        // DELETE depuis l'API
        await supprimerPlante(id);

        // Recharger les créatures
        const data = await getPlants();

        // Afficher la liste actualisée
        renderPlants(data);

        // État : succès
        console.log("Créature supprimée avec succès !");

    } catch (error) {
        console.error("Erreur lors de la suppression :", error);

        emptyMessage.textContent =
                "Erreur lors de la suppression de la plante.";
            emptyMessage.style.display = "block";
    } finally {
        // Fin de l'opération
        btnDelete.disabled = false;
    }
});

// MODE MODIFICATION

let editingCreatureId = null;


// MODIFIER UNE CREATURE


const emptyMessage = document.getElementById("emptyMessage");

container.addEventListener("click", async function (e) {
    
    const editButton = e.target.closest(".edit-btn");

    if (!editButton) return;

    const id = editButton.dataset.id;

    try {

        // GET /creatures/:id
        const plante = await getPlanteById(id);
        
        // Activer le mode modification
        editingCreatureId = plante.id;

        // Remplir le formulaire
        openEditModal(plante);

        // // Modifier le titre du formulaire
        // const formTitle = plantForm.querySelector("h2");

        // if (formTitle) {
        //     formTitle.textContent = "Modifier une plante";
        // }

        // // Modifier le bouton submit
        // button.textContent = "Modifier";

        // // Afficher le formulaire
        // plantForm.scrollIntoView({
        //     behavior: "smooth",
        //     block: "center"
        // });

        // Valider les données chargées
        validateForm();

    } catch (error) {

        console.error("Erreur :", error);

        emptyMessage.textContent =
                "Impossible de récupérer la plante.";
            emptyMessage.style.display = "block";

    }
});



// SUBMIT : AJOUT OU MODIFICATION
const plantForm = document.getElementById("plantForm");


plantForm.addEventListener("submit", async function (e) {
    const button = document.getElementById("submitBtn");
    e.preventDefault();

    if (!validateForm()) {
        return;
    }
    const data = getData();

    try {

        let result;

        // MODE MODIFICATION

        if (editingCreatureId !== null) {
            const formMessage = document.getElementById("formMessage");
            
            // PUT /plants/:id
            result = await modifierPlante(
                editingCreatureId,
                data
            );

            formMessage.textContent =
                    "Créature modifiée avec succès !"

            formMessage.style.color = "green";

        }

        // MODE AJOUT

        else {

            // Vérifier si la plante existe déjà
            const plants = await getPlants();

            const existingPlant = plants.find(plant =>
                plant.name.trim().toLowerCase() ===
                data.name.trim().toLowerCase()
            );

            if (existingPlant) {
                const formMessage = document.getElementById("formMessage");

                formMessage.textContent =
                    "Erreur : cette plante existe déjà dans votre inventaire.";

                formMessage.style.color = "red";

                return;
            }

            // Ajouter la plante
            result = await ajouterPlante(data);

            const formMessage = document.getElementById("formMessage");

            formMessage.textContent ="Plante ajoutée avec succès !";
            formMessage.style.color = "green";

        }

        // METTRE À JOUR LES DONNÉES

        const updatedPlants = await getPlants();

        renderPlants(updatedPlants);

        // RÉINITIALISER LE FORMULAIRE

        plantForm.reset();

        editingCreatureId = null;

        // Restaurer le titre
        const formTitle = plantForm.querySelector("h2");

        if (formTitle) {
            formTitle.textContent = "Ajouter une créature";
        }

        // Restaurer le texte du bouton
        button.textContent = "Ajouter";

    } catch (error) {

        console.error("Erreur :", error);

        console.log(
            editingCreatureId !== null
                ? "Erreur : impossible de modifier la créature."
                : "Erreur : impossible d'ajouter la créature."
        );

    }
});

// Vérifier à chaque modification
plantForm.addEventListener("input", checkFormValidity);
plantForm.addEventListener("change", checkFormValidity);