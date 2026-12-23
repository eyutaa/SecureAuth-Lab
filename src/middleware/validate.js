const { body, validationResult } = require("express-validator");

// Validate registration details
const validateRegistration = [
    body("username")
        .trim()
        .isLength({ min: 3, max: 50 })
        .withMessage("Username must be between 3 and 50 characters."),

    body("email")
        .trim()
        .isEmail()
        .withMessage("Enter a valid email address.")
        .normalizeEmail(),

    body("password")
        .isLength({ min: 8, max: 128 })
        .withMessage("Password must be between 8 and 128 characters."),

    (req, res, next) => {
        const errors = validationResult(req);

        if (!errors.isEmpty()) {
            return res.status(400).json({
                message: "Invalid input. Please check your details."
            });
        }

        next();
    }
];

// Validate login details
const validateLogin = [
    body("email")
        .trim()
        .isEmail()
        .withMessage("Enter a valid email address.")
        .normalizeEmail(),

    body("password")
        .isLength({ min: 1, max: 128 })
        .withMessage("Password is required."),

    (req, res, next) => {
        const errors = validationResult(req);

        if (!errors.isEmpty()) {
            return res.status(400).json({
                message: "Invalid input. Please check your details."
            });
        }

        next();
    }
];

module.exports = {
    validateRegistration,
    validateLogin
};