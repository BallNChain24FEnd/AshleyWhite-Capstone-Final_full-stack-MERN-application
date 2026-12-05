# Couture Culture — API Testing

## Phase 1: User Authentication and Security

### Testing Summary

| Testing Category | Postman Tests Passed |
|---|---:|
| Server and database verification | 3 |
| User registration and validation | 5 |
| User login and JWT generation | 4 |
| Protected user profiles | 4 |
| Total | 16 |

### Test Accounts

| User | Username | Email |
|---|---|---|
| User A | CoutureCurator | curator@example.com |
| User B | FashionEnthusiast | enthusiast@example.com |

### Initial Results

| Test | Method | Endpoint | Expected Status | Result |
|---|---|---|---|---|
| 1. Welcome Route | GET | / | 200 OK | Passed |
| 2. API Health Check | GET | /api/health | 200 OK | Passed |
| 3. Invalid Route | GET | /api/invalid | 404 Not Found | Passed |

### Registration Results

| Test | Description | Method | Endpoint | Expected | Actual | Status |
|---|---|---|---|---|---|---|
| 4 | Register User A | POST | /api/users/register | 201 | 201 | Passed |
| 5 | Register User B | POST | /api/users/register | 201 | 201 | Passed |
| 6 | Duplicate registration | POST | /api/users/register | 409 | 409 | Passed |
| 7 | Missing required field | POST | /api/users/register | 400 | 400 | Passed |
| 8 | Invalid password length | POST | /api/users/register | 400 | 400 | Passed |

### Login Results

| Test | Description | Method | Endpoint | Expected | Actual | Status |
|---|---|---|---|---|---|---|
| 9 | Login User A | POST | /api/users/login | 200 | 200 | Passed |
| 10 | Login User B | POST | /api/users/login | 200 | 200 | Passed |
| 11 | Incorrect password | POST | /api/users/login | 401 | 401 | Passed |
| 12 | Unregistered email | POST | /api/users/login | 401 | 401 | Passed |

### Protected Profile Results

| Test | Description | Method | Endpoint | Expected | Actual | Status |
|---|---|---|---|---|---|---|
| 13 | Get User A profile | GET | /api/users/me | 200 | 200 | Passed |
| 14 | Get User B profile | GET | /api/users/me | 200 | 200 | Passed |
| 15 | Profile without token | GET | /api/users/me | 401 | 401 | Passed |
| 16 | Profile with invalid token | GET | /api/users/me | 401 | 401 | Passed |

