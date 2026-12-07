
const recipeList = document.getElementById("recipe-list");
const searchInput = document.getElementById("search-input");
const searchButton = document.getElementById("search-button");
const favouriteList = document.getElementById("favourite-list");
const detailsContainer = document.getElementById("recipe-details");

async function loadRecipes(searchTerm = "chicken") {
    recipeList.innerHTML = "<p>Loading recipes...</p>";

    try {
        const recipes = await fetchRecipes(searchTerm);

        if (recipes.length === 0) {
            recipeList.innerHTML = "<p>No recipes found.</p>";
            return;
        }

        recipeList.innerHTML = "";

        recipes.forEach((recipe) => {
            const card = document.createElement("div");
            card.className = "recipe-card";

            card.innerHTML = `
                <img src="${recipe.strMealThumb}" alt="${recipe.strMeal}">
                <h3>${recipe.strMeal}</h3>
                <p>${recipe.strCategory || "Recipe"}</p>
                <button class="details-button" data-id="${recipe.idMeal}">
                    View Details
                </button>
                <button class="favourite-button" data-id="${recipe.idMeal}">
                    Add to Favourites
                </button>
            `;

            recipeList.appendChild(card);
        });
    } catch (error) {
        recipeList.innerHTML = "<p>Unable to load recipes. Please try again.</p>";
        console.error(error);
    }
}

function closeRecipeDetails() {
    detailsContainer.innerHTML = "";
}

async function showRecipeDetails(recipeId) {
    detailsContainer.innerHTML = "<p>Loading details...</p>";

    try {
        const recipe = await fetchRecipeDetails(recipeId);

        if (!recipe) {
            detailsContainer.innerHTML = "<p>Recipe details not found.</p>";
            return;
        }

        let ingredients = "";

        for (let i = 1; i <= 20; i++) {
            const ingredient = recipe[`strIngredient${i}`];
            const measure = recipe[`strMeasure${i}`];

            if (ingredient && ingredient.trim()) {
                ingredients += `<li>${measure} ${ingredient}</li>`;
            }
        }

        detailsContainer.innerHTML = `
            <button class="close-details-button">Close Details ✕</button>
            <h2>${recipe.strMeal}</h2>
            <img src="${recipe.strMealThumb}" alt="${recipe.strMeal}" width="250">
            <h3>Ingredients</h3>
            <ul>${ingredients}</ul>
            <h3>Instructions</h3>
            <p>${recipe.strInstructions}</p>
        `;

        detailsContainer.scrollIntoView({ behavior: "smooth" });
    } catch (error) {
        detailsContainer.innerHTML = "<p>Unable to load recipe details.</p>";
        console.error(error);
    }
}

function displayFavourites() {
    const favourites = getFavourites();
    favouriteList.innerHTML = "";

    if (favourites.length === 0) {
        favouriteList.innerHTML = "<p>No favourite recipes saved yet.</p>";
        return;
    }

    favourites.forEach((recipe) => {
        const card = document.createElement("div");
        card.className = "recipe-card";

        card.innerHTML = `
            <img src="${recipe.strMealThumb}" alt="${recipe.strMeal}">
            <h3>${recipe.strMeal}</h3>
            <button class="details-button" data-id="${recipe.idMeal}">
                View Details
            </button>
            <button class="remove-favourite-button" data-id="${recipe.idMeal}">
                Remove
            </button>
        `;

        favouriteList.appendChild(card);
    });
}

searchButton.addEventListener("click", () => {
    const searchTerm = searchInput.value.trim();
    closeRecipeDetails();
    loadRecipes(searchTerm || "chicken");
});

searchInput.addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
        const searchTerm = searchInput.value.trim();
        closeRecipeDetails();
        loadRecipes(searchTerm || "chicken");
    }
});

searchInput.addEventListener("input", () => {
    if (searchInput.value.trim() === "") {
        closeRecipeDetails();
        loadRecipes();
    }
});

recipeList.addEventListener("click", async (event) => {
    const recipeId = event.target.dataset.id;

    if (event.target.classList.contains("details-button")) {
        showRecipeDetails(recipeId);
    }

    if (event.target.classList.contains("favourite-button")) {
        const recipe = await fetchRecipesById(recipeId);

        if (recipe) {
            addFavourite(recipe);
            displayFavourites();
        }
    }
});

favouriteList.addEventListener("click", (event) => {
    const recipeId = event.target.dataset.id;

    if (event.target.classList.contains("details-button")) {
        showRecipeDetails(recipeId);
    }

    if (event.target.classList.contains("remove-favourite-button")) {
        removeFavourite(recipeId);
        displayFavourites();
    }
});

detailsContainer.addEventListener("click", (event) => {
    if (event.target.classList.contains("close-details-button")) {
        closeRecipeDetails();
    }
});

document.querySelectorAll(".nav-links a").forEach((link) => {
    link.addEventListener("click", closeRecipeDetails);
});

async function fetchRecipesById(id) {
    return await fetchRecipeDetails(id);
}

const contactForm = document.getElementById("contact-form");
const formMessage = document.getElementById("form-message");

contactForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const name = document.getElementById("contact-name").value.trim();
    const email = document.getElementById("contact-email").value.trim();
    const message = document.getElementById("contact-message").value.trim();

    if (!name || !email || !message) {
        formMessage.textContent = "Please fill in all fields.";
        return;
    }

    formMessage.textContent = "Thank you! Your message has been submitted.";
    contactForm.reset();
});

displayFavourites();
loadRecipes();
