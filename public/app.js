// State management
let currentMode = null;
let availableModes = [];

// DOM elements
const modeSelection = document.getElementById('modeSelection');
const recipeDisplay = document.getElementById('recipeDisplay');
const modesContainer = document.getElementById('modesContainer');
const loading = document.getElementById('loading');
const recipeModeTitle = document.getElementById('recipeModeTitle');
const recipesContainer = document.getElementById('recipesContainer');
const backBtn = document.getElementById('backBtn');

// Initialize app
async function init() {
  await loadModes();
  setupEventListeners();
}

// Load available modes from API
async function loadModes() {
  try {
    const response = await fetch('/api/modes');
    const data = await response.json();
    availableModes = data.modes;
    renderModes();
  } catch (error) {
    console.error('Error loading modes:', error);
    alert('Failed to load modes. Please refresh the page.');
  }
}

// Render mode buttons
function renderModes() {
  modesContainer.innerHTML = '';
  
  const modeLabels = {
    'quick': { label: '⚡ Quick', color: 'bg-yellow-500 hover:bg-yellow-600' },
    'comfort': { label: '❤️ Comfort', color: 'bg-red-500 hover:bg-red-600' },
    'healthy': { label: '🥗 Healthy', color: 'bg-green-500 hover:bg-green-600' },
    'dessert': { label: '🍰 Dessert', color: 'bg-pink-500 hover:bg-pink-600' }
  };

  availableModes.forEach(mode => {
    const button = document.createElement('button');
    const modeInfo = modeLabels[mode] || { label: mode.charAt(0).toUpperCase() + mode.slice(1), color: 'bg-blue-500 hover:bg-blue-600' };
    
    button.className = `${modeInfo.color} text-white font-semibold py-4 px-6 rounded-lg transition duration-200 transform hover:scale-105 shadow-md`;
    button.textContent = modeInfo.label;
    button.addEventListener('click', () => selectMode(mode));
    
    modesContainer.appendChild(button);
  });
}

// Select a mode and fetch all recipes
async function selectMode(mode) {
  currentMode = mode;
  showLoading();
  await fetchRecipes(mode);
}

// Fetch all recipes for the selected mode
async function fetchRecipes(mode) {
  try {
    const response = await fetch(`/api/recipe/${mode}`);
    const data = await response.json();
    
    if (data.recipes && data.recipes.length > 0) {
      displayRecipes(data.recipes, mode);
    } else {
      alert('No recipes found. Please try again.');
      hideLoading();
    }
  } catch (error) {
    console.error('Error fetching recipes:', error);
    alert('Failed to fetch recipes. Please try again.');
    hideLoading();
  }
}

// Display all recipes
function displayRecipes(recipes, mode) {
  const modeLabels = {
    'quick': '⚡ Quick',
    'comfort': '❤️ Comfort',
    'healthy': '🥗 Healthy',
    'dessert': '🍰 Dessert'
  };
  
  recipeModeTitle.textContent = `${modeLabels[mode] || mode.charAt(0).toUpperCase() + mode.slice(1)} Recipes (${recipes.length})`;
  recipesContainer.innerHTML = '';
  
  recipes.forEach((recipe, index) => {
    const recipeCard = document.createElement('div');
    recipeCard.className = 'border border-gray-200 rounded-lg p-5 hover:shadow-md transition-shadow';
    
    recipeCard.innerHTML = `
      <div class="flex justify-between items-start mb-3">
        <h3 class="text-xl font-semibold text-gray-800">${recipe.name}</h3>
        <span class="text-sm text-gray-500">#${index + 1}</span>
      </div>
      <div class="mb-4">
        <h4 class="text-sm font-semibold text-gray-700 mb-1">Ingredients:</h4>
        <p class="text-gray-600 text-sm">${recipe.ingredients}</p>
      </div>
      <div>
        <h4 class="text-sm font-semibold text-gray-700 mb-1">Instructions:</h4>
        <p class="text-gray-600 text-sm whitespace-pre-line">${recipe.instructions}</p>
      </div>
    `;
    
    recipesContainer.appendChild(recipeCard);
  });
  
  hideLoading();
  modeSelection.classList.add('hidden');
  recipeDisplay.classList.remove('hidden');
}

// Show loading state
function showLoading() {
  loading.classList.remove('hidden');
  modeSelection.classList.add('hidden');
  recipeDisplay.classList.add('hidden');
}

// Hide loading state
function hideLoading() {
  loading.classList.add('hidden');
}

// Setup event listeners
function setupEventListeners() {
  backBtn.addEventListener('click', () => {
    currentMode = null;
    recipeDisplay.classList.add('hidden');
    modeSelection.classList.remove('hidden');
  });
}

// Initialize when DOM is loaded
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}

