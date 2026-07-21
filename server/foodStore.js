/**
 * foodStore.js
 * ------------
 * In-memory "mock database" implemented as a singleton.
 *
 * Why a singleton?
 * Node.js caches modules after the first `require()`. Because this module
 * exports a single, already-constructed instance (not the class itself),
 * every file that requires "./foodStore" gets a reference to the exact
 * same object in memory. That means all routes share one consistent list
 * of food items for the lifetime of the server process.
 *
 * This stands in for a real NoSQL database (e.g. MongoDB) for the purposes
 * of this proof-of-concept.
 */

class FoodStore {
  constructor() {
    // Seed data: 5 food items, each with an id, name, and price.
    this.foods = [
      { id: 1, name: "Margherita Pizza", price: 12.99 },
      { id: 2, name: "Chicken Shawarma Wrap", price: 9.5 },
      { id: 3, name: "Caesar Salad", price: 8.25 },
      { id: 4, name: "Beef Burger", price: 11.0 },
      { id: 5, name: "Vegetable Stir Fry", price: 10.75 },
    ];
  }

  /**
   * getAll()
   * Returns every food item currently in the store.
   * A shallow copy is returned so callers can't mutate the
   * internal array directly from outside the class.
   */
  getAll() {
    return [...this.foods];
  }
}

// Export a single shared instance — this is what makes it a singleton.
// Every `require('./foodStore')` call anywhere in the app receives
// this same object, never a fresh one.
module.exports = new FoodStore();
