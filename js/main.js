import { categories, ingredients, recipes } from './data.js';
import { renderRecipes, renderCategories, renderIngredients } from './render.js';

let activeCategory = 'vegetables'; // Какая категория открыта сейчас
let selectedIngredients = [];      // Массив id выбранных продуктов

const recipesGrid = document.querySelector('#recipes-grid');
const categoriesContainer = document.querySelector('#categories-list');
const ingredientsContainer = document.querySelector('#ingredients-list');
const resetBtn = document.querySelector('#reset-btn');

function updateFridge() {
  renderCategories(categories, activeCategory, categoriesContainer);

  const visibleIngredients = ingredients.filter(function (item) {
    return item.category === activeCategory;
  });

  renderIngredients(visibleIngredients, selectedIngredients, ingredientsContainer);
}

recipesGrid.addEventListener('click', function (event) {
  const toggleBtn = event.target.closest('[data-action="toggle"]');
  if (!toggleBtn) {
    return;
  }

  const card = toggleBtn.closest('.recipe-card');
  card.classList.toggle('is-expanded');
});

categoriesContainer.addEventListener('click', function (event) {
  const btn = event.target.closest('.category-btn');
  if (!btn) {
    return;
  }

  activeCategory = btn.dataset.category;
  updateFridge();
});

ingredientsContainer.addEventListener('click', function (event) {
  const btn = event.target.closest('.ingredient-btn');
  if (!btn) {
    return;
  }

  const id = btn.dataset.ingredient;

  if (selectedIngredients.includes(id)) {
    selectedIngredients = selectedIngredients.filter(function (item) {
      return item !== id;
    });
  } else {
    selectedIngredients.push(id);
  }
  console.log('Выбранные продукты:', selectedIngredients);
  updateFridge();
});

resetBtn.addEventListener('click', function () {
  selectedIngredients = [];
  console.log('Выбранные продукты:', selectedIngredients);
  updateFridge();
});

renderRecipes(recipes, recipesGrid);
updateFridge();