
function getFavourites() {
    try {
        const favourites = localStorage.getItem("favourites");

        if (!favourites) {
            return [];
        }

        const parsedFavourites = JSON.parse(favourites);

        if (!Array.isArray(parsedFavourites)) {
            return [];
        }

        return parsedFavourites.filter(
            (recipe) =>
                recipe &&
                typeof recipe === "object" &&
                recipe.idMeal &&
                recipe.strMeal
        );
    } catch (error) {
        console.error("Invalid favourites data:", error);
        localStorage.removeItem("favourites");
        return [];
    }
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
    const favourites = getFavourites();

    const updatedFavourites = favourites.filter(
        (recipe) => recipe.idMeal !== recipeId
    );

    saveFavourites(updatedFavourites);
}
