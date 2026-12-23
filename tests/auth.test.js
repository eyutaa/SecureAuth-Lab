
const request = require("supertest");
const app = require("../src/app");
const pool = require("../src/config/db");

describe("SecureAuth Authentication Tests", () => {

    test("Homepage should respond successfully", async () => {
        const response = await request(app).get("/");

        expect(response.statusCode).toBe(200);
        expect(response.body.message).toBe(
            "SecureAuth Lab is running."
        );
    });

    test("Registration should reject invalid input", async () => {
        const response = await request(app)
            .post("/api/auth/register")
            .send({
                username: "ab",
                email: "invalid-email",
                password: "123"
            });

        expect(response.statusCode).toBe(400);
        expect(response.body.message).toBe(
            "Invalid input. Please check your details."
        );
    });

    test("Login should reject invalid email", async () => {
        const response = await request(app)
            .post("/api/auth/login")
            .send({
                email: "wrong-email",
                password: "Password123!"
            });

        expect(response.statusCode).toBe(400);
    });

    test("Login should use a generic error for unknown accounts", async () => {
        const response = await request(app)
            .post("/api/auth/login")
            .send({
                email: "unknown@example.com",
                password: "WrongPassword123!"
            });

        expect(response.statusCode).toBe(401);
        expect(response.body.message).toBe(
            "Invalid email or password."
        );
    });

});

// Close the database connection after all tests finish
afterAll(async () => {
    await pool.end();
});
