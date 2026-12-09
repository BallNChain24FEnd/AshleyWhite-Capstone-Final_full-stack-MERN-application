# Couture Culture: The Global Fashion Experience

## Deployment: Going Live!

- Frontend: https://couture-culture.onrender.com
- Backend: https://couture-culture-backend.onrender.com
- Frontend Hosting Site: Render Static
- Backend Hosting Service: Render Web
- With Database: MongoDB Atlas

The application uses production CORS configuration as well.

## Code Organization and Consolidation

During the final development stages, I reviewed the application structure and consolidated related components, custom hooks, pages, and stylesheets to improve maintainability and reduce unnecessary file duplication. Several files contain multiple closely related functions or components as i noticed.

### What Improvements I wish to make

Future development will focus on expanding fashion house content, additional competition categories, accessibility improvements, comprehensive regression testing, image licensing verification, and production account security.

Couture Culture is an independent educational capstone project developed for the Per Scholas AI Native Software Development program.

## Project Description

Couture Culture is a full-stack MERN application that combines
luxury fashion education, cultural history, and interactive
community voting.

The application features ten internationally recognized fashion
houses and allows registered users to create and manage personal
fashion challenges through the "Who Wore It Best?" experience.

## Core Features

- Secure user registration and JWT authentication.
- Fashion challenge and fashion entry CRUD operations.
- Ownership-based authorization and public voting results.
- Historical and contemporary luxury fashion brand profiles.
- Responsive React frontend and RESTful Express backend.

## Development Phases

- Phase 1: Planning and Backend Foundation
- Phase 2: Core Backend API
- Phase 3: Frontend Development
- Phase 4: Deployment and Presentation

## Database Models

- User
- Challenge
- FashionEntry

Voting records are embedded within the Challenge model.
Fashion brand history is maintained in a reusable backend
data file and served through public RESTful API endpoints.

## Technologies Used

- MongoDB Atlas
- Mongoose
- Express.js
- React
- Node.js
- Vite
- JavaScript
- JWT
- bcrypt
- Axios
- Postman
- Git and GitHub
- Render