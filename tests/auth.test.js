// 📁 tests/auth.test.js

/**
 * 🔐 Authentication API Tests
 * This file tests the core authentication features:
 *  - User Registration
 *  - User Login
 *  - Fetching Profile (Protected Route)
 */

const request = require("supertest");
const app = require("../app"); // Import your Express app
const db = require("../config/db");

let token = "";

beforeAll(async () => {
  // Ensure test database connection
  await db.promise().query("DELETE FROM Users WHERE email='testuser@example.com'");
});

afterAll(async () => {
  // Close DB connection after tests
  await db.end();
});

describe("🔐 AUTH API TESTS", () => {
  // ✅ Test 1: Register a new user
  it("should register a new user successfully", async () => {
    const res = await request(app)
      .post("/api/auth/register")
      .send({
        username: "testuser",
        email: "testuser@example.com",
        password: "TestPassword123"
      });

    expect(res.statusCode).toBe(201);
    expect(res.body).toHaveProperty("message", "User registered successfully");
    expect(res.body).toHaveProperty("user_id");
  });

  // ✅ Test 2: Login with correct credentials
  it("should log in successfully and return a JWT", async () => {
    const res = await request(app)
      .post("/api/auth/login")
      .send({
        email: "testuser@example.com",
        password: "TestPassword123"
      });

    expect(res.statusCode).toBe(200);
    expect(res.body).toHaveProperty("token");
    token = res.body.token; // Save token for later tests
  });

  // ✅ Test 3: Access protected profile route
  it("should access the user profile with valid JWT", async () => {
    const res = await request(app)
      .get("/api/auth/profile")
      .set("Authorization", `Bearer ${token}`);

    expect(res.statusCode).toBe(200);
    expect(res.body).toHaveProperty("email", "testuser@example.com");
  });

  // ❌ Test 4: Access protected route without token
  it("should return 401 if no token is provided", async () => {
    const res = await request(app).get("/api/auth/profile");
    expect(res.statusCode).toBe(401);
  });

  // ❌ Test 5: Access with invalid token
  it("should return 403 for an invalid JWT", async () => {
    const res = await request(app)
      .get("/api/auth/profile")
      .set("Authorization", "Bearer INVALID_TOKEN");

    expect(res.statusCode).toBe(403);
  });
});
