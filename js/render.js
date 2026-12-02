import { mealNames } from './data.js';

function createRecipeCard(recipe) {
  const card = document.createElement('article');
  card.classList.add('recipe-card');
  card.dataset.id = recipe.id;

  const media = document.createElement('div');
  media.classList.add('recipe-media');

  const img = document.createElement('img');
  img.classList.add('recipe-img');
  img.src = recipe.image;
  img.alt = recipe.title;

  const badges = document.createElement('div');
  badges.classList.add('recipe-badges');

  const mealBadge = document.createElement('span');
  mealBadge.classList.add('badge');
  mealBadge.textContent = mealNames[recipe.meal];

  const timeBadge = document.createElement('span');
  timeBadge.classList.add('badge', 'badge--fast');
  timeBadge.textContent = `${recipe.time} мин`;

  badges.appendChild(mealBadge);
  badges.appendChild(timeBadge);

  const favBtn = document.createElement('button');
  favBtn.type = 'button';
  favBtn.classList.add('fav-btn');
  favBtn.dataset.action = 'favorite';
  favBtn.textContent = '♡';

  media.appendChild(img);
  media.appendChild(badges);
  media.appendChild(favBtn);

  const body = document.createElement('div');
  body.classList.add('recipe-body');

  const title = document.createElement('h3');
  title.classList.add('recipe-title');
  title.textContent = recipe.title;

  const collapsed = document.createElement('div');
  collapsed.classList.add('recipe-collapsed');

  const status = document.createElement('div');
  status.classList.add('recipe-status');

  const statusIcon = document.createElement('span');
  statusIcon.classList.add('status-icon');
  statusIcon.textContent = '✓';

  const statusText = document.createElement('span');
  statusText.textContent = 'Ингредиенты в наличии';

  status.appendChild(statusIcon);
  status.appendChild(statusText);

  const openBtn = document.createElement('button');
  openBtn.type = 'button';
  openBtn.classList.add('btn-primary');
  openBtn.dataset.action = 'toggle';
  openBtn.textContent = 'Посмотреть рецепт';

  collapsed.appendChild(status);
  collapsed.appendChild(openBtn);

  const details = document.createElement('div');
  details.classList.add('recipe-details');

  const ingredientsList = document.createElement('ul');
  ingredientsList.classList.add('recipe-ingredients-list');
  recipe.ingredientsText.forEach(function (item) {
    const li = document.createElement('li');
    li.textContent = item;
    ingredientsList.appendChild(li);
  });

  const stepsList = document.createElement('ol');
  stepsList.classList.add('recipe-steps-list');
  recipe.steps.forEach(function (step) {
    const li = document.createElement('li');
    li.textContent = step;
    stepsList.appendChild(li);
  });

  const closeBtn = document.createElement('button');
  closeBtn.type = 'button';
  closeBtn.classList.add('btn-outline', 'btn-full');
  closeBtn.dataset.action = 'toggle';
  closeBtn.textContent = 'Свернуть';

  details.appendChild(ingredientsList);
  details.appendChild(stepsList);
  details.appendChild(closeBtn);

  body.appendChild(title);
  body.appendChild(collapsed);
  body.appendChild(details);

  card.appendChild(media);
  card.appendChild(body);

  return card;
}

export function renderRecipes(recipesList, container) {
  container.innerHTML = '';
  recipesList.forEach(function (recipe) {
    const card = createRecipeCard(recipe);
    container.appendChild(card);
  });
}

export function renderCategories(categories, activeCategory, container) {
  container.innerHTML = '';
  categories.forEach(function (category) {
    const button = document.createElement('button');
    button.type = 'button';
    button.classList.add('category-btn');
    button.textContent = category.name;
    button.dataset.category = category.id;

    if (category.id === activeCategory) {
      button.classList.add('active');
    }
    container.appendChild(button);
  });
}

export function renderIngredients(ingredients, selectedIds, container) {
  container.innerHTML = '';
  ingredients.forEach(function (item) {
    const button = document.createElement('button');
    button.type = 'button';
    button.classList.add('ingredient-btn');
    button.textContent = `${item.emoji} ${item.name}`;
    button.dataset.ingredient = item.id;

    if (selectedIds.includes(item.id)) {
      button.classList.add('active');
    }
    container.appendChild(button);
  });
}