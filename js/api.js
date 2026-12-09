const API_URL = "https://www.themealdb.com/api/json/v1/1";

async function fetchRecipes(searchTerm = "") {
    const response = await fetch(
        `${API_URL}/search.php?s=${encodeURIComponent(searchTerm)}`
    );

    if (!response.ok) {
        throw new Error("Failed to fetch recipes");
    }

    const data = await response.json();

    return data.meals || [];
}

async function fetchAllRecipes() {
    const letters = "abcdefghijklmnopqrstuvwxyz".split("");

    const results = await Promise.all(
        letters.map(async (letter) => {
            const response = await fetch(
                `${API_URL}/search.php?f=${letter}`
            );

            if (!response.ok) {
                throw new Error("Failed to fetch all recipes");
            }

            const data = await response.json();

            return data.meals || [];
        })
    );

    const allRecipes = results.flat();

    const uniqueRecipes = [
        ...new Map(
            allRecipes.map((recipe) => [recipe.idMeal, recipe])
        ).values()
    ];

    return uniqueRecipes;
}

async function fetchCategories() {
    const response = await fetch(`${API_URL}/list.php?c=list`);

    if (!response.ok) {
        throw new Error("Failed to fetch categories");
    }

    const data = await response.json();

    const excludedCategories = [
        "Lamb",
        "Miscellaneous",
        "Vegan",
        "Pork"
    ];

    return (data.meals || []).filter(
        (category) => !excludedCategories.includes(category.strCategory)
    );
}

async function fetchRecipesByCategory(category) {
    const response = await fetch(
        `${API_URL}/filter.php?c=${encodeURIComponent(category)}`
    );

    if (!response.ok) {
        throw new Error("Failed to fetch category recipes");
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
