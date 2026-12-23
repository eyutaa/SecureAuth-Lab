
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

## 7. Session Expiry Verification

Session expiry was verified manually using PowerShell.

Test procedure:
1. Temporarily configured the session lifetime to 5 seconds.
2. Logged in with a test account.
3. Waited 7 seconds.
4. Requested the protected `/api/auth/me` endpoint.

Result:
- Login: Successful.
- Session after expiry: Rejected.
- HTTP response: 401 Unauthorized.

The final session lifetime was restored to 15 minutes (900000 milliseconds).

## 8. Final Security Assessment

The project demonstrates defensive authentication controls through password hashing, server-side validation, secure session cookies, session expiry, logout, rate limiting, and generic authentication errors.

Automated tests: 7 passed, 0 failed.
