# Login App Backend

This is the backend API for the Login App, built with [NestJS](https://nestjs.com/).
It provides authentication endpoints and connects to a MongoDB database.

## Features

- **API Framework**: Built on top of NestJS for modular and scalable architecture.
- **Database**: Uses MongoDB with Mongoose (via `@nestjs/mongoose`).
- **Security**:
  - Encrypted passwords using `bcrypt`.
  - JWT (JSON Web Tokens) based authentication.
  - Passport strategies for Local and JWT auth.

## Prerequisites

- [Node.js](https://nodejs.org/) (LTS recommended)
- [MongoDB](https://www.mongodb.com/) (running locally or a cloud instance like MongoDB Atlas).

## Getting Started

1.  **Clone the repository** (if you haven't already).

2.  **Install dependencies**:

    ```bash
    cd login-expo-mongo-backend
    npm install
    ```

3.  **Environment Setup**:

    Copy the example environment file and configure it:

    ```bash
    cp .env.example .env
    ```

    Update the `.env` file with your specific configuration, particularly:
    - `MONGO_URI`: Connection string for your MongoDB database.
    - `JWT_SECRET`: A secret key for signing internal tokens.

4.  **Run the server**:

    ```bash
    # Development mode (watch mode)
    npm run start:dev

    # Production mode
    npm run start:prod
    ```

    The server will typically start on `http://localhost:3000` (check `main.ts` or logs to confirm).

## Scripts

- `npm run build`: Build the project for production.
- `npm run format`: Format source code using Prettier.
- `npm run start`: Run the app.
- `npm run start:dev`: Run the app in watch mode (development).
- `npm run lint`: Lint the code using ESLint.
- `npm run test`: Run unit tests.
- `npm run test:e2e`: Run end-to-end tests.

## Tech Stack

- **Framework**: NestJS
- **Language**: TypeScript
- **Database**: MongoDB / Mongoose
- **Auth**: Passport, JWT, Bcrypt
