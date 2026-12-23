
const express = require("express");
const bcrypt = require("bcrypt");
const pool = require("../config/db");

const {
    validateRegistration,
    validateLogin
} = require("../middleware/validate");

const router = express.Router();

// REGISTER
router.post("/register", validateRegistration, async (req, res) => {
    try {
        const { username, email, password } = req.body;

        const existingUser = await pool.query(
            "SELECT id FROM users WHERE email = $1 OR username = $2",
            [email, username]
        );

        if (existingUser.rows.length > 0) {
            return res.status(409).json({
                message: "Unable to create account with those details."
            });
        }

        const passwordHash = await bcrypt.hash(password, 12);

        await pool.query(
            `INSERT INTO users (username, email, password_hash)
             VALUES ($1, $2, $3)`,
            [username, email, passwordHash]
        );

        return res.status(201).json({
            message: "Account created successfully."
        });

    } catch (error) {
        console.error("Registration error:", error.message);

        return res.status(500).json({
            message: "Unable to complete your request."
        });
    }
});

// LOGIN
router.post("/login", validateLogin, async (req, res) => {
    try {
        const { email, password } = req.body;

        const result = await pool.query(
            "SELECT id, username, email, password_hash FROM users WHERE email = $1",
            [email]
        );

        const user = result.rows[0];

        if (!user) {
            return res.status(401).json({
                message: "Invalid email or password."
            });
        }

        const passwordMatches = await bcrypt.compare(
            password,
            user.password_hash
        );

        if (!passwordMatches) {
            return res.status(401).json({
                message: "Invalid email or password."
            });
        }

        req.session.userId = user.id;

        return res.status(200).json({
            message: "Login successful.",
            user: {
                id: user.id,
                username: user.username,
                email: user.email
            }
        });

    } catch (error) {
        console.error("Login error:", error.message);

        return res.status(500).json({
            message: "Unable to complete your request."
        });
    }
});

// PROTECTED ROUTE: CURRENT USER
router.get("/me", async (req, res) => {
    try {
        if (!req.session.userId) {
            return res.status(401).json({
                message: "Authentication required."
            });
        }

        const result = await pool.query(
            "SELECT id, username, email FROM users WHERE id = $1",
            [req.session.userId]
        );

        if (result.rows.length === 0) {
            return res.status(401).json({
                message: "Authentication required."
            });
        }

        return res.status(200).json({
            user: result.rows[0]
        });

    } catch (error) {
        console.error("User lookup error:", error.message);

        return res.status(500).json({
            message: "Unable to complete your request."
        });
    }
});

// LOGOUT
router.post("/logout", (req, res) => {
    req.session.destroy((error) => {
        if (error) {
            return res.status(500).json({
                message: "Unable to complete your request."
            });
        }

        res.clearCookie("secureauth.sid");

        return res.status(200).json({
            message: "Logged out successfully."
        });
    });
});

module.exports = router;
