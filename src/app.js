require("dotenv").config();

const express = require("express");
const session = require("express-session");
const PgSession = require("connect-pg-simple")(session);
const helmet = require("helmet");
const { rateLimit } = require("express-rate-limit");
const pool = require("./config/db");
const authRoutes = require("./routes/auth");

const app = express();

// Security headers
app.use(helmet());

// Parse JSON requests
app.use(express.json({ limit: "10kb" }));

// Session configuration
app.use(
    session({
        name: "secureauth.sid",
        store: new PgSession({
            pool: pool,
            tableName: "user_sessions",
            createTableIfMissing: true
        }),
        secret: process.env.SESSION_SECRET,
        resave: false,
        saveUninitialized: false,
        cookie: {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: "strict",
            maxAge: Number(process.env.SESSION_MAX_AGE) || 900000
        }
    })
);

// Login rate limiting
const loginLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 5,
    standardHeaders: "draft-8",
    legacyHeaders: false,
    message: {
        message: "Too many login attempts. Please try again later."
    }
});

// Basic health check
app.get("/", (req, res) => {
    res.json({
        message: "SecureAuth Lab is running."
    });
});

// Authentication routes
app.use("/api/auth", (req, res, next) => {
    if (req.path === "/login") {
        return loginLimiter(req, res, next);
    }

    next();
}, authRoutes);

module.exports = app;