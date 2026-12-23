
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

    test("Protected route should reject unauthenticated users", async () => {
        const response = await request(app).get("/api/auth/me");

        expect(response.statusCode).toBe(401);
        expect(response.body.message).toBe(
            "Authentication required."
        );
    });

    test("Login should create a secure session cookie", async () => {
        const agent = request.agent(app);

        const response = await agent
            .post("/api/auth/login")
            .send({
                email: "student@example.com",
                password: "StudentTest123!"
            });

        expect(response.statusCode).toBe(200);

        const cookie = response.headers["set-cookie"].find(
            (item) => item.startsWith("secureauth.sid=")
        );

        expect(cookie).toBeDefined();
        expect(cookie.toLowerCase()).toContain("httponly");
        expect(cookie.toLowerCase()).toContain("samesite=strict");
        expect(cookie.toLowerCase()).toContain("expires=");
    });

    test("Logged-in user should access the protected route and logout", async () => {
        const agent = request.agent(app);

        const loginResponse = await agent
            .post("/api/auth/login")
            .send({
                email: "student@example.com",
                password: "StudentTest123!"
            });

        expect(loginResponse.statusCode).toBe(200);

        const userResponse = await agent.get("/api/auth/me");

        expect(userResponse.statusCode).toBe(200);
        expect(userResponse.body.user.email).toBe(
            "student@example.com"
        );

        const logoutResponse = await agent.post("/api/auth/logout");

        expect(logoutResponse.statusCode).toBe(200);
        expect(logoutResponse.body.message).toBe(
            "Logged out successfully."
        );

        const afterLogoutResponse = await agent.get("/api/auth/me");

        expect(afterLogoutResponse.statusCode).toBe(401);
    });

});

afterAll(async () => {
    await pool.end();
});
