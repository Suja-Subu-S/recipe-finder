
const recipeList = document.getElementById("recipe-list");
const searchInput = document.getElementById("search-input");
const searchButton = document.getElementById("search-button");
const favouriteList = document.getElementById("favourite-list");
const detailsContainer = document.getElementById("recipe-details");
const categoryList = document.getElementById("category-list");
const recipeHeading = document.getElementById("recipe-heading");

let activeCategory = "All";

async function loadRecipes(searchTerm = "chicken") {
    activeCategory = "All";
    updateActiveCategory();

    recipeHeading.textContent = "Search Results";
    recipeList.innerHTML = '<p class="status-message">Loading recipes...</p>';

    try {
        const recipes = await fetchRecipes(searchTerm);
        displayRecipes(recipes);
    } catch (error) {
        recipeList.innerHTML =
            '<p class="error-message">Unable to load recipes. Please try again.</p>';
        console.error(error);
    }
}

function displayRecipes(recipes) {
    recipeList.innerHTML = "";

    if (!recipes || recipes.length === 0) {
        recipeList.innerHTML =
            '<p class="status-message">No recipes found. Try another search.</p>';
        return;
    }

    recipes.forEach((recipe) => {
        const card = document.createElement("div");
        card.className = "recipe-card";

        card.innerHTML = `
            <img src="${recipe.strMealThumb}" alt="${recipe.strMeal}">
            <div class="recipe-card-content">
                <h3>${recipe.strMeal}</h3>
                <p>${recipe.strCategory || activeCategory || "Recipe"}</p>
                <div class="recipe-card-actions">
                    <button class="details-button" data-id="${recipe.idMeal}">
                        View Details
                    </button>
                    <button class="favourite-button secondary-button" data-id="${recipe.idMeal}">
                        Add to Favourites
                    </button>
                </div>
            </div>
        `;

        recipeList.appendChild(card);
    });
}

async function loadCategories() {
    categoryList.innerHTML =
        '<p class="status-message">Loading categories...</p>';

    try {
        const categories = await fetchCategories();

        categoryList.innerHTML = "";

        const allButton = document.createElement("button");
        allButton.className = "category-button active";
        allButton.textContent = "All";
        allButton.dataset.category = "All";
        categoryList.appendChild(allButton);

        categories.forEach((category) => {
            const button = document.createElement("button");
            button.className = "category-button";
            button.textContent = category.strCategory;
            button.dataset.category = category.strCategory;

            categoryList.appendChild(button);
        });
    } catch (error) {
        categoryList.innerHTML =
            '<p class="error-message">Unable to load categories.</p>';
        console.error(error);
    }
}

function updateActiveCategory() {
    const buttons = categoryList.querySelectorAll(".category-button");

    buttons.forEach((button) => {
        button.classList.toggle(
            "active",
            button.dataset.category === activeCategory
        );
    });
}

async function loadCategoryRecipes(category) {
    activeCategory = category;
    updateActiveCategory();

    searchInput.value = "";
    closeRecipeDetails();

    recipeHeading.textContent =
        category === "All" ? "Popular Recipes" : `${category} Recipes`;

    recipeList.innerHTML =
        '<p class="status-message">Loading recipes...</p>';

    try {
        const recipes =
            category === "All"
                ? await fetchRecipes("chicken")
                : await fetchRecipesByCategory(category);

        displayRecipes(recipes);
    } catch (error) {
        recipeList.innerHTML =
            '<p class="error-message">Unable to load recipes. Please try again.</p>';
        console.error(error);
    }
}

function closeRecipeDetails() {
    detailsContainer.innerHTML = "";
}

async function showRecipeDetails(recipeId) {
    detailsContainer.innerHTML =
        '<p class="status-message">Loading recipe details...</p>';

    try {
        const recipe = await fetchRecipeDetails(recipeId);

        if (!recipe) {
            detailsContainer.innerHTML =
                '<p class="status-message">Recipe details not found.</p>';
            return;
        }

        let ingredients = "";

        for (let i = 1; i <= 20; i++) {
            const ingredient = recipe[`strIngredient${i}`];
            const measure = recipe[`strMeasure${i}`];

            if (ingredient && ingredient.trim()) {
                ingredients += `<li>${measure || ""} ${ingredient}</li>`;
            }
        }

        detailsContainer.innerHTML = `
            <button class="close-details-button">Close Details ✕</button>
            <h2>${recipe.strMeal}</h2>
            <img src="${recipe.strMealThumb}" alt="${recipe.strMeal}">
            <h3>Ingredients</h3>
            <ul>${ingredients}</ul>
            <h3>Instructions</h3>
            <p>${recipe.strInstructions}</p>
        `;

        detailsContainer.scrollIntoView({ behavior: "smooth" });
    } catch (error) {
        detailsContainer.innerHTML =
            '<p class="error-message">Unable to load recipe details.</p>';
        console.error(error);
    }
}

function displayFavourites() {
    const favourites = getFavourites();

    favouriteList.innerHTML = "";

    if (favourites.length === 0) {
        favouriteList.innerHTML =
            '<p class="status-message">No favourite recipes saved yet.</p>';
        return;
    }

    favourites.forEach((recipe) => {
        const card = document.createElement("div");
        card.className = "recipe-card";

        card.innerHTML = `
            <img src="${recipe.strMealThumb}" alt="${recipe.strMeal}">
            <div class="recipe-card-content">
                <h3>${recipe.strMeal}</h3>
                <div class="recipe-card-actions">
                    <button class="details-button" data-id="${recipe.idMeal}">
                        View Details
                    </button>
                    <button class="remove-favourite-button secondary-button" data-id="${recipe.idMeal}">
                        Remove
                    </button>
                </div>
            </div>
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

categoryList.addEventListener("click", (event) => {
    if (event.target.classList.contains("category-button")) {
        const category = event.target.dataset.category;
        loadCategoryRecipes(category);
    }
});

recipeList.addEventListener("click", async (event) => {
    const recipeId = event.target.dataset.id;

    if (event.target.classList.contains("details-button")) {
        showRecipeDetails(recipeId);
    }

    if (event.target.classList.contains("favourite-button")) {
        const recipe = await fetchRecipeDetails(recipeId);

        if (recipe) {
            addFavourite(recipe);
            displayFavourites();
            event.target.textContent = "Added to Favourites";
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
    link.addEventListener("click", () => {
        closeRecipeDetails();
        document.getElementById("menu-toggle").checked = false;
    });
});

// Contact Form Validation

const contactForm = document.getElementById("contact-form");
const formMessage = document.getElementById("form-message");

const nameInput = document.getElementById("contact-name");
const emailInput = document.getElementById("contact-email");
const messageInput = document.getElementById("contact-message");

const nameError = document.getElementById("name-error");
const emailError = document.getElementById("email-error");
const messageError = document.getElementById("message-error");

function validateName() {
    if (nameInput.value.trim() === "") {
        nameError.textContent = "Please enter your name.";
        return false;
    }

    nameError.textContent = "";
    return true;
}

function validateEmail() {
    const email = emailInput.value.trim();
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (email === "") {
        emailError.textContent = "Please enter your email.";
        return false;
    }

    if (!emailPattern.test(email)) {
        emailError.textContent = "Please enter a valid email address.";
        return false;
    }

    emailError.textContent = "";
    return true;
}

function validateMessage() {
    if (messageInput.value.trim() === "") {
        messageError.textContent = "Please enter your message.";
        return false;
    }

    messageError.textContent = "";
    return true;
}

nameInput.addEventListener("input", validateName);
emailInput.addEventListener("input", validateEmail);
messageInput.addEventListener("input", validateMessage);

contactForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const isNameValid = validateName();
    const isEmailValid = validateEmail();
    const isMessageValid = validateMessage();

    if (!isNameValid || !isEmailValid || !isMessageValid) {
        formMessage.textContent = "";
        return;
    }

    formMessage.textContent =
        "Thank you! Your message has been submitted.";

    contactForm.reset();

    nameError.textContent = "";
    emailError.textContent = "";
    messageError.textContent = "";
});

displayFavourites();
loadCategories();
loadCategoryRecipes("All");
