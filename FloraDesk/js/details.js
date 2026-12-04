const params = new URLSearchParams(window.location.search);
const plantId = params.get("id");


document.getElementById("plantsTableBody").addEventListener("click", (e) => {

    const detailsButton = e.target.closest(".details-btn");

    if (!detailsButton) return;

    const id = detailsButton.dataset.id;

    window.location.href = `details.html?id=${id}`;
});
