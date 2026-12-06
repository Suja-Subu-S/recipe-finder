
function getFavourites() {
    return JSON.parse(localStorage.getItem("favourites")) || [];
}

function saveFavourites(favourites) {
    localStorage.setItem("favourites", JSON.stringify(favourites));
}

function addFavourite(recipe) {
    const favourites = getFavourites();

    const alreadyExists = favourites.some(
        (item) => item.idMeal === recipe.idMeal
    );

    if (!alreadyExists) {
        favourites.push(recipe);
        saveFavourites(favourites);
    }
}

function removeFavourite(recipeId) {
    const favourites = getFavourites().filter(
        (recipe) => recipe.idMeal !== recipeId
    );

    saveFavourites(favourites);
}
