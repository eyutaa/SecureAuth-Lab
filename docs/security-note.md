
# SecureAuth Lab – Authentication Security Note

## 1. Project Overview

SecureAuth Lab is a Node.js authentication application developed to demonstrate defensive authentication controls.

The application uses Express.js, PostgreSQL, bcrypt, and express-session.

## 2. Security Controls Implemented

### Password Security
- Passwords are hashed using bcrypt.
- A bcrypt cost factor of 12 is used.
- Plain-text passwords are never stored in the database.

### Server-Side Input Validation
- Usernames must contain between 3 and 50 characters.
- Email addresses are validated and normalized.
- Passwords must contain between 8 and 128 characters during registration.
- Invalid requests are rejected with HTTP 400.

### Session Security
- Sessions are stored in PostgreSQL.
- HTTP-only cookies prevent JavaScript access to session cookies.
- SameSite is set to Strict.
- Secure cookies are enabled in production.
- Session lifetime is configured to 15 minutes.

### Logout
- Logout destroys the server-side session.
- The session cookie is cleared after logout.

### Login Rate Limiting
- Login attempts are limited to 5 requests per 15 minutes.
- Excessive attempts receive HTTP 429.

### Generic Authentication Errors
- Incorrect email addresses and passwords receive the same error message.
- This helps prevent account enumeration.

## 3. Database Security

The users table stores:
- User ID
- Username
- Email
- Password hash
- Account creation timestamp

SQL queries use parameterized values to reduce SQL injection risks.

## 4. Automated Testing

Automated tests are implemented using Jest and Supertest.

Current test coverage includes:
- Homepage availability.
- Registration input validation.
- Login email validation.
- Generic errors for unknown accounts.

Test command:

npm test

Latest test result:
- Test suites passed: 1
- Tests passed: 4
- Tests failed: 0

## 5. Security Limitations and Future Improvements

- Add password reset functionality.
- Add multi-factor authentication.
- Add monitoring and alerting for suspicious login attempts.
- Add automated tests for session expiry and logout.
- Enforce HTTPS in production.
- Consider account lockout or additional abuse protections.

## 6. Conclusion

SecureAuth Lab demonstrates essential defensive authentication controls, including password hashing, input validation, secure session configuration, logout, rate limiting, and generic authentication errors.
