
// DOM Elements
const addCardBtn = document.getElementById('addCard');
const cardLista = document.getElementById('card-lista');
const receitaDisplay = document.getElementById('receita-display');

// Store recipes in memory
let recipes = [];

// Initialize interface
function init() {
    addCardBtn.addEventListener('click', createDefaultRecipe);
    // Show a welcome message or empty state initially
    receitaDisplay.innerHTML = '<div style="text-align:center; color: #9ca3af; margin-top: 50px;"><h2>Select a recipe or add a new one +</h2></div>';
}

// Create a default "Quick Add" recipe
function createDefaultRecipe() {
    const recipe = {
        id: Date.now(),
        title: "Sem Título",
        ingredients: "",
        preparation: ""
    };

    recipes.push(recipe);
    addRecipeCard(recipe);
    renderRecipe(recipe); // Immediately show/edit the new recipe
}

// Add card to sidebar list
function addRecipeCard(recipe) {
    const li = document.createElement('li');
    li.className = 'card card-lista';
    li.dataset.id = recipe.id; // Store ID for updates
    li.innerText = recipe.title;

    li.onclick = () => {
        highlightCard(recipe.id);
        renderRecipe(recipe);
    };

    cardLista.appendChild(li);
    // Smooth scroll to the new item
    li.scrollIntoView({ behavior: 'smooth', block: 'end' });
}

// Render the editable recipe view
function renderRecipe(recipe) {
    receitaDisplay.innerHTML = '';

    const view = document.createElement('div');
    view.className = 'recipe-view';

    // Editable Title
    const titleInput = document.createElement('input');
    titleInput.type = 'text';
    titleInput.className = 'edit-title';
    titleInput.value = recipe.title;
    titleInput.placeholder = "Recipe Title";
    titleInput.oninput = (e) => updateRecipe(recipe.id, 'title', e.target.value);

    // Editable Ingredients
    const h3Ing = document.createElement('h3');
    h3Ing.innerText = 'Ingredients';

    const ingInput = document.createElement('textarea');
    ingInput.className = 'edit-content';
    ingInput.value = recipe.ingredients;
    ingInput.placeholder = "List ingredients here...";
    ingInput.rows = 5;
    ingInput.oninput = (e) => updateRecipe(recipe.id, 'ingredients', e.target.value);

    // Editable Preparation
    const h3Prep = document.createElement('h3');
    h3Prep.innerText = 'Preparation';

    const prepInput = document.createElement('textarea');
    prepInput.className = 'edit-content';
    prepInput.value = recipe.preparation;
    prepInput.placeholder = "Describe preparation steps...";
    prepInput.rows = 5;
    prepInput.oninput = (e) => updateRecipe(recipe.id, 'preparation', e.target.value);

    // Delete Button
    const deleteBtn = document.createElement('button');
    deleteBtn.className = 'btn-delete';
    deleteBtn.innerText = 'Delete Recipe';
    deleteBtn.onclick = () => deleteRecipe(recipe.id);

    view.appendChild(titleInput);
    view.appendChild(h3Ing);
    view.appendChild(ingInput);
    view.appendChild(h3Prep);
    view.appendChild(prepInput);
    view.appendChild(deleteBtn);

    receitaDisplay.appendChild(view);

    // Ensure highlight matches current view
    highlightCard(recipe.id);
}

// Update recipe model and sidebar
function updateRecipe(id, field, value) {
    const recipe = recipes.find(r => r.id === id);
    if (!recipe) return;

    recipe[field] = value;

    // Update sidebar title in real-time if title changes
    if (field === 'title') {
        const card = document.querySelector(`.card-lista[data-id="${id}"]`);
        if (card) {
            card.innerText = value.trim() === '' ? 'Sem Título' : value;
        }
    }
}

// Delete recipe
function deleteRecipe(id) {
    const confirmed = confirm("Are you sure you want to delete this recipe?");
    if (!confirmed) return;

    // Remove from array
    recipes = recipes.filter(r => r.id !== id);

    // Remove from sidebar
    const card = document.querySelector(`.card-lista[data-id="${id}"]`);
    if (card) {
        card.remove();
    }

    // Reset display
    receitaDisplay.innerHTML = '<div style="text-align:center; color: #9ca3af; margin-top: 50px;"><h2>Select a recipe or add a new one +</h2></div>';
}

// Helper to highlight active card
function highlightCard(id) {
    document.querySelectorAll('.card').forEach(c => c.classList.remove('active'));
    const card = document.querySelector(`.card-lista[data-id="${id}"]`);
    if (card) card.classList.add('active');
}

init();
