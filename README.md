Recipe Finder

A responsive web application that helps users discover recipes using the [TheMealDB API](https://www.themealdb.com/api.php). Users can search for recipes, view ingredients and cooking instructions, and save their favourite recipes.

Live Demo

Coming soon – GitHub Pages deployment will be added here.

Screenshots

Desktop View
![Recipe Finder Desktop](screenshots/desktop-view.png)

Mobile View
![Recipe Finder Mobile](screenshots/mobile-view.png)

Desktop Wireframe
![Recipe Finder Desktop Wireframe](images/wireframe-desktop.png)

Features

- Search recipes by name.
- Display recipe cards with images.
- View recipe details, ingredients and cooking instructions.
- Add recipes to favourites.
- Remove recipes from favourites.
- Save favourite recipes using LocalStorage.
- Handle invalid favourites data safely.
- Contact form with individual field validation.
- Display validation and success messages.
- Show loading and error messages.
- Responsive layout for mobile, tablet and desktop.

Technologies Used

- HTML5
- CSS3
- JavaScript
- Fetch API
- TheMealDB API
- LocalStorage
- Git and GitHub

API

This project uses the [TheMealDB API](https://www.themealdb.com/api.php) to retrieve recipe information.

Project Structure

```text
recipe-finder/
│
├── index.html
├── README.md
│
├── css/
│   ├── style.css
│   └── responsive.css
│
├── js/
│   ├── api.js
│   ├── app.js
│   └── storage.js
│
├── images/
│   ├── wireframe-desktop.png
│   └── wireframe-mobile.png
│
├── screenshots/
│   ├── desktop-view.png
│   └── mobile-view.png
│
├── docs/
│   └── requirements.md
│
└── Day18Task_Suja/
    ├── TESTING.md
    ├── BUG_LOG.md
    └── screenshots/
```

How to Run

1. Clone this repository:

   ```bash
   git clone https://github.com/Suja-Subu-S/recipe-finder.git
   ```

2. Open the project folder in Visual Studio Code.
3. Install or enable the Live Server extension.
4. Right-click `index.html`.
5. Select **Open with Live Server**.
6. Search for recipes and explore the available features.

Testing

The project is tested manually for:

- Initial page loading.
- Recipe search.
- Empty and invalid searches.
- Recipe details.
- Ingredients and instructions.
- Adding and removing favourites.
- LocalStorage persistence.
- Contact form validation.
- Responsive layout across different screen sizes.
- Error handling.

Detailed test cases and results are available in `Day18Task_Suja/TESTING.md`.

Future Improvements

- Filter recipes by category.
- Search recipes by ingredients.
- Add dark mode.
- Add pagination.
- Improve recipe recommendations.

Author

Suja

GitHub: [Suja-Subu-S](https://github.com/Suja-Subu-S)

Repository: [Recipe Finder](https://github.com/Suja-Subu-S/recipe-finder)

Project Demo Video

Watch the Recipe Finder project demonstration:

[Watch Demo Video](https://drive.google.com/file/d/1P8i3JsqqQiyhxQH5nUydhYo-LYOHAI9w/view?usp=sharing)