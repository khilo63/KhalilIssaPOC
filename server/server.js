/**
 * server.js
 * ---------
 * Express entry point for the Full Stack Application Proof-of-Concept.
 */

const path = require("path");
const express = require("express");
const foodStore = require("./foodStore");

const app = express();

// --- Middleware -----------------------------------------------------------

// Parse incoming JSON request bodies (needed for any future POST/PUT routes,
// and good practice to set up even though this POC only implements GET).
app.use(express.json());

// Serve the static frontend (index.html, css, client-side js) from /public.
app.use(express.static(path.join(__dirname, "..", "public")));

// --- Routes -----------------------------------------------------------

/**
 * GET /foods
 * Returns the full list of food items from the mock database.
 * Responds 200 with a JSON array on success.
 */
app.get("/foods", (req, res) => {
  const foods = foodStore.getAll();
  console.log(`GET /foods -> returning ${foods.length} item(s)`);
  res.status(200).json(foods);
});

// --- 404 handling -----------------------------------------------------------

// Catches any request that didn't match a route or static file above.
app.use((req, res) => {
  console.log(`404 - No route found for ${req.method} ${req.originalUrl}`);
  res.status(404).json({ error: "Not Found" });
});

// --- Server startup -----------------------------------------------------------

// Use the platform-assigned port when available (e.g. Replit sets PORT),
// falling back to 3000 for local development.
const PORT = process.env.PORT || 3000;

// Only start listening when this file is run directly (not when it's

if (require.main === module) {
  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
    console.log(`Local: http://localhost:${PORT}`);
  });
}

module.exports = app;
