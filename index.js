// ========= SELECT ELEMENTS =========
const tabs = document.querySelectorAll(".tab");
const tabContents = document.querySelectorAll(".tab-content");
const recipeTitle = document.querySelector(".recipe-title");
const recipeSubtitle = document.querySelector(".recipe-subtitle");
const tagsContainer = document.querySelector(".tags");
const ingredientList = document.querySelector(".ingredient-list");
const instructionsList = document.querySelector(".instructions-list");
const nutritionBox = document.getElementById("nutrition");
const tipsList = document.querySelector(".tips-list");
const imgBox = document.querySelector(".recipe-img img");

const btnRandom = document.querySelector(".btn-random");


// ========= TAB SWITCHING =========
tabs.forEach(tab => {
  tab.addEventListener("click", () => {
    // Remove active from all
    tabs.forEach(t => t.classList.remove("active"));
    tabContents.forEach(c => c.classList.remove("active"));

    // Active the clicked one
    tab.classList.add("active");

    const targetId = tab.dataset.tab;
    const target = document.getElementById(targetId);
    if (target) target.classList.add("active");
  });
});


// ========= LOAD A RECIPE INTO THE CARD =========
function loadRecipe(r) {
  if (!r) return;

  // Title + Desc
  recipeTitle.textContent = r.name || "";
  recipeSubtitle.textContent = r.desc || "";

  // Image
  if (r.image) imgBox.src = r.image;

  // Tags
  tagsContainer.innerHTML = "";
  if (Array.isArray(r.tags)) {
    r.tags.forEach(tag => {
      const t = document.createElement("span");
      t.className = "tag";
      t.textContent = tag.trim();
      tagsContainer.appendChild(t);
    });
  }

  // Ingredients
  ingredientList.innerHTML = "";
  if (Array.isArray(r.ingredients)) {
    r.ingredients.forEach((item, i) => {
      ingredientList.innerHTML += `
        <li><span>${i + 1}</span> ${item}</li>
      `;
    });
  }

  // Instructions
  instructionsList.innerHTML = "";
  if (Array.isArray(r.instructions)) {
    r.instructions.forEach((step, i) => {
      instructionsList.innerHTML += `
        <li><span class="number-square">${i + 1}</span> ${step}</li>
      `;
    });
  }

  // Nutrition (safely)
  const nut = r.nutrition || {};
  if (nutritionBox) {
    const grid = nutritionBox.querySelector(".nutrition-grid");
    if (grid) {
      grid.innerHTML = `
        <div class="nutri-card">
          <i class="fa-solid fa-fire" style="color:#f55510"></i>
          <span class="nutri-title">Calories</span>
          <span class="nutri-value">${nut.calories || "-"}</span>
        </div>

        <div class="nutri-card">
          <i class="fa-solid fa-dumbbell" style="color:#155dfc"></i>
          <span class="nutri-title">Protein</span>
          <span class="nutri-value">${nut.protein || "-"}</span>
        </div>

        <div class="nutri-card">
          <i class="fa-solid fa-wheat-awn" style="color:#eac971"></i>
          <span class="nutri-title">Carbs</span>
          <span class="nutri-value">${nut.carbs || "-"}</span>
        </div>

        <div class="nutri-card">
          <i class="fa-solid fa-droplet" style="color:#e7000b"></i>
          <span class="nutri-title">Fat</span>
          <span class="nutri-value">${nut.fat || "-"}</span>
        </div>

        <div class="nutri-card">
          <i class="fa-solid fa-seedling" style="color:#00a63e;"></i>
          <span class="nutri-title">Fiber</span>
          <span class="nutri-value">${nut.fiber || "-"}</span>
        </div>

        <div class="nutri-card">
          <i class="fa-solid fa-cube" style="color:#e60076;"></i>
          <span class="nutri-title">Sodium</span>
          <span class="nutri-value">${nut.sodium || "-"}</span>
        </div>
      `;
    }
  }

  // Chef's Tips
  if (tipsList) {
    tipsList.innerHTML = "";
    if (Array.isArray(r.tips) && r.tips.length) {
      r.tips.forEach((tip, i) => {
        tipsList.innerHTML += `<li><span class="number-square">${i + 1}</span> ${tip}</li>`;
      });
    } else {
      tipsList.innerHTML = "<li>No tips available.</li>";
    }
  }
}


// ========= RANDOM BUTTON =========
if (btnRandom) {
  btnRandom.addEventListener("click", () => {
    if (typeof recipes === "undefined" || !Array.isArray(recipes) || recipes.length === 0) {
      console.warn("No recipes array available.");
      return;
    }

    const randomIndex = Math.floor(Math.random() * recipes.length);
    loadRecipe(recipes[randomIndex]);

    // ارجع للتاب الأول (Ingredients)
    tabs.forEach(t => t.classList.remove("active"));
    const ingTab = document.querySelector("[data-tab='ingredients']");
    if (ingTab) ingTab.classList.add("active");

    tabContents.forEach(c => c.classList.remove("active"));
    const ingContent = document.getElementById("ingredients");
    if (ingContent) ingContent.classList.add("active");
  });
}


// ========= LOAD DEFAULT RECIPE AT START =========
if (typeof recipes !== "undefined" && Array.isArray(recipes) && recipes.length) {
  loadRecipe(recipes[0]);
} else {
  // if recipes not yet defined (shouldn't happen after fixing script order)
  console.warn("recipes array not found at startup. Make sure meals.js is loaded before index.js");
}
