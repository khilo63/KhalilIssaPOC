/**
 * Basic test coverage for the GET /foods endpoint, using Jest + Supertest.
 */

const request = require("supertest");
const app = require("../server/server");

describe("GET /foods", () => {
  it("responds with 200 status code", async () => {
    const response = await request(app).get("/foods");
    expect(response.statusCode).toBe(200);
  });

  it("responds with JSON content type", async () => {
    const response = await request(app).get("/foods");
    expect(response.headers["content-type"]).toMatch(/json/);
  });

  it("returns an array of 5 food items", async () => {
    const response = await request(app).get("/foods");
    expect(Array.isArray(response.body)).toBe(true);
    expect(response.body.length).toBe(5);
  });

  it("each food item has id, name, and price fields", async () => {
    const response = await request(app).get("/foods");
    response.body.forEach((food) => {
      expect(food).toHaveProperty("id");
      expect(food).toHaveProperty("name");
      expect(food).toHaveProperty("price");
    });
  });
});

describe("Unknown routes", () => {
  it("responds with 404 for a route that doesn't exist", async () => {
    const response = await request(app).get("/not-a-real-route");
    expect(response.statusCode).toBe(404);
  });
});
