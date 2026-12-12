document.getElementById("loadBtn").addEventListener("click", loadRestaurants);

async function loadRestaurants() {
  const container = document.getElementById("restaurant-list");
  container.innerHTML = "<p>Loading restaurants...</p>";

  try {
    const response = await fetch("restaurants.json");

    if (!response.ok) {
      throw new Error(`HTTP error! Status: ${response.status}`);
    }

    const restaurants = await response.json();

    
    container.innerHTML = "";

    restaurants.forEach((restaurant) => {
      const card = document.createElement("div");
      card.className = "card";

      const name = document.createElement("h3");
      name.textContent = restaurant.name;

      const category = document.createElement("p");
      category.innerHTML = `<strong>Category:</strong> ${restaurant.category}`;

      const location = document.createElement("p");
      location.innerHTML = `<strong>Location:</strong> ${restaurant.location}`;

      card.appendChild(name);
      card.appendChild(category);
      card.appendChild(location);
      container.appendChild(card);
    });
  } catch (error) {
    console.error("Failed to fetch restaurant data:", error);
    container.innerHTML = `<p class="error">Error loading restaurants: ${error.message}</p>`;
  }
}