
## 4. Automated Testing

Automated tests are implemented using Jest and Supertest.

The test suite verifies:

- Homepage availability.
- Registration input validation.
- Login email validation.
- Generic authentication errors.
- Rejection of unauthenticated access.
- HTTP-only session cookie.
- SameSite Strict cookie configuration.
- Session expiration cookie attribute.
- Successful login and protected route access.
- Successful logout and rejection of access after logout.

### Latest Test Results

Command:

npm test

- Test suites passed: 1
- Tests passed: 7
- Tests failed: 0
