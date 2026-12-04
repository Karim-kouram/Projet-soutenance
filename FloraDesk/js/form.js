
export function validateForm() {
    const name = document.getElementById("name").value.trim();
    const category = document.getElementById("category").value;
    const price = document.getElementById("price").value.trim();
    const quantity = document.getElementById("quantity").value.trim();

    let isValid = true;

    // Regex
    const nameRegex = /^[a-zA-ZÀ-ÿ\s'-]{2,50}$/;
    const priceRegex = /^(?!0+(?:\.0+)?$)\d+(?:\.\d{1,2})?$/;
    const quantityRegex = /^\d+$/;

    // Validation du nom
    if (!nameRegex.test(name)) {
        showError("name", "Nom invalide (2 à 50 caractères).");
        isValid = false;
    } else {
        clearError("name");
    }

    // Validation de la catégorie
    if (category === "") {
        showError("category", "Veuillez choisir une catégorie.");
        isValid = false;
    } else {
        clearError("category");
    }

    // Validation du prix
    if (!priceRegex.test(price)) {
        showError("price", "Prix invalide (exemple : 25 ou 25.50).");
        isValid = false;
    } else {
        clearError("price");
    }

    // Validation de la quantité
    if (!quantityRegex.test(quantity)) {
        showError("quantity", "La quantité doit être un entier positif ou égal à 0.");
        isValid = false;
    } else {
        clearError("quantity");
    }

    return isValid;
}


export function checkFormValidity() {
    const submitBtn = document.getElementById("submitBtn");
    submitBtn.disabled = !plantForm.checkValidity();
}



export function getData(){
    
    const newPlant = {
        id: `plt-${Date.now()}`,
        name: document.getElementById("name").value.trim(),
        scientificName: document.getElementById("scientificName").value.trim(),
        category: document.getElementById("category").value,
        exposition: document.getElementById("exposition").value,
        watering: document.getElementById("watering").value,
        quantity: Number(document.getElementById("quantity").value),
        price: Number(document.getElementById("price").value),
        image: document.getElementById("image").value.trim()
    };

    return newPlant

}

// Afficher erreur
function showError(fieldId, message) {
    const field = document.getElementById(fieldId);
    let error = document.getElementById(`${fieldId}Error`);

    if (!error) {
        error = document.createElement("small");
        error.id = `${fieldId}Error`;
        error.className = "error-message";
        field.insertAdjacentElement("afterend", error);
    }

    error.textContent = message;
    field.classList.add("input-error");
}

// Supprimer erreur
function clearError(fieldId) {
    const field = document.getElementById(fieldId);
    const error = document.getElementById(`${fieldId}Error`);

    if (error) error.remove();

    field.classList.remove("input-error");
}


