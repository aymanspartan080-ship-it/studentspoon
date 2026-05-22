function searchRecipes(query) {
    let cards = document.querySelectorAll(".card");

    cards.forEach(card => {
        let text = card.innerText.toLowerCase();
        card.style.display = text.includes(query.toLowerCase()) ? "block" : "none";
    });
}

function favourite(btn) {
    btn.innerText = "Favourited ❤️";
}

function addRecipe(event) {
    event.preventDefault();

    let title = document.getElementById("title").value;
    let cost = document.getElementById("cost").value;

    alert(title + " added successfully!");

    event.target.reset();
}