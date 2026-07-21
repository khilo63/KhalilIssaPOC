/**
 * script.js
 */

// Run once the page has finished loading.
document.addEventListener("DOMContentLoaded", () => {
  fetchFoods();
});

/**
 * fetchFoods()
 * Fetches the list of foods from the server and calls renderFoods to display them in the table.
 */
async function fetchFoods() {
  try {
    const response = await fetch("/foods");

    if (!response.ok) {
      throw new Error(`Request failed with status ${response.status}`);
    }

    const foods = await response.json();
    renderFoods(foods);
  } catch (error) {
    console.error("Failed to load foods:", error);
  }
}

/**
 * renderFoods(foods)
 * Clears the existing table body and inserts one row per food item.
 */
function renderFoods(foods) {
  const tbody = document.querySelector("#foodTable tbody");
  tbody.innerHTML = ""; // clear any existing rows before re-rendering

  foods.forEach((food) => {
    const row = document.createElement("tr");

    const idCell = document.createElement("td");
    idCell.textContent = food.id;

    const nameCell = document.createElement("td");
    nameCell.textContent = food.name;

    const priceCell = document.createElement("td");
    priceCell.textContent = `$${food.price.toFixed(2)}`;

    row.appendChild(idCell);
    row.appendChild(nameCell);
    row.appendChild(priceCell);

    tbody.appendChild(row);
  });
}
