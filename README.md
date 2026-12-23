
# SecureAuth Lab – Defensive Authentication Controls

A beginner-friendly cybersecurity project demonstrating secure authentication practices using Node.js, Express, PostgreSQL, and bcrypt.

## Project Objective

Implement defensive authentication controls and demonstrate them using automated tests.

## Technologies Used

- Node.js
- Express.js
- PostgreSQL
- bcrypt
- express-session
- connect-pg-simple
- express-rate-limit
- Helmet
- express-validator
- Jest
- Supertest

## Project Features

- Secure password hashing using bcrypt.
- Server-side registration and login validation.
- PostgreSQL user database.
- PostgreSQL-backed session storage.
- HTTP-only and SameSite Strict session cookies.
- Secure cookies in production.
- 15-minute session lifetime.
- Logout and session destruction.
- Login rate limiting.
- Generic authentication error messages.
- Automated tests using Jest and Supertest.

## Project Structure

```text
SecureAuth-Lab/
├── src/
│   ├── config/
│   │   └── db.js
│   ├── middleware/
│   │   └── validate.js
│   ├── routes/
│   │   └── auth.js
│   ├── app.js
│   └── server.js
├── tests/
│   └── auth.test.js
├── docs/
│   └── security-note.md
├── .env.example
├── .gitignore
├── package.json
└── README.md
```

## Installation

Clone the repository:

```bash
git clone YOUR_REPOSITORY_URL
cd SecureAuth-Lab
```

Install dependencies:

```bash
npm install
```

Create a `.env` file using `.env.example` as a template.

Configure your PostgreSQL database and session secret in `.env`.

Create a PostgreSQL database named `secureauth_db` and run the SQL table creation script described in the project documentation.

## Run the Application

```bash
npm run dev
```

Open:

http://localhost:3000

## Run Automated Tests

```bash
npm test
```


## Current Test Results

Automated testing is performed using Jest and Supertest.

- Test suites passed: 1
- Tests passed: 7
- Tests failed: 0

Security tests cover input validation, generic authentication errors, protected routes, session cookies, login, and logout.

## Security Documentation

See `docs/security-note.md` for the implemented controls, test results, and future improvements.

## Author

Developed as part of the Edvyro Cybersecurity Task 2.
