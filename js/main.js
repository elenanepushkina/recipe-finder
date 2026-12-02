import { recipes } from './data.js';
import { renderRecipes } from './render.js';

const recipesGrid = document.querySelector('#recipes-grid');

renderRecipes(recipes, recipesGrid);