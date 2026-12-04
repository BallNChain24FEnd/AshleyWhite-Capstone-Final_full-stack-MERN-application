# Couture Culture — API Testing

## Planned Testing Categories

- User registration
- User login
- JWT authentication
- Fashion challenge CRUD
- Fashion entry CRUD
- Ownership-based authorization
- Public competition access
- Voting and duplicate vote prevention
- Voting percentage calculations
- Fashion brand history API

## Testing Tool

Postman

## Local Backend URL

http://localhost:3025 


## Commit 2 — Server and Database

### Verification Notes

- MongoDB Atlas connection successful.
- Correct database name confirmed.
- Express server running on port 3025.
- Environment variables configured securely.
- JWT secret generated and stored in .env.

### Results

| Test | Method | Endpoint | Expected Status | Result |
|---|---|---|---|---|
| 1. Welcome Route | GET | / | 200 OK | Passed |
| 2. API Health Check | GET | /api/health | 200 OK | Passed |
| 3. Invalid Route | GET | /api/invalid | 404 Not Found | Passed |
