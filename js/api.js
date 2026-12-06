
const API_URL = "https://www.themealdb.com/api/json/v1/1";

async function fetchRecipes(searchTerm = "chicken") {
    const response = await fetch(
        `${API_URL}/search.php?s=${encodeURIComponent(searchTerm)}`
    );

    if (!response.ok) {
        throw new Error("Failed to fetch recipes");
    }

    const data = await response.json();

    return data.meals || [];
}

async function fetchRecipeDetails(id) {
    const response = await fetch(`${API_URL}/lookup.php?i=${id}`);

    if (!response.ok) {
        throw new Error("Failed to fetch recipe details");
    }

    const data = await response.json();

    return data.meals ? data.meals[0] : null;
}
