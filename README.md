# Task Manager Application

This is a full-stack task manager application with a Next.js frontend and a Node.js/Express backend.

## Prerequisites

- Node.js (v18 or later recommended)
- npm
- MongoDB (a running instance or a connection string from a cloud provider like MongoDB Atlas)

## Backend Setup

The backend is a Node.js application using Express and Mongoose.

1.  **Navigate to the backend directory:**
    ```bash
    cd backend
    ```

2.  **Install dependencies:**
    ```bash
    npm install
    ```

3.  **Create a `.env` file:**
    Create a file named `.env` in the `backend` directory and add the following environment variables.

    ```
    MONGO_URI=<your_mongodb_connection_string>
    JWT_SECRET=<your_jwt_secret>
    PORT=5000
    ```

    - `MONGO_URI`: Your MongoDB connection string.
    - `JWT_SECRET`: A secret key for signing JWTs (e.g., `averylongandsecuresecretkey`).
    - `PORT`: The port on which the backend server will run.

4.  **Start the backend server:**
    The default `package.json` does not contain a start script, so you can run the server with:
    ```bash
    node index.js
    ```
    Or for development with automatic restarts, you can use `nodemon`:
    ```bash
    npx nodemon index.js
    ```
    The backend server will be running on `http://localhost:5000`.

## Frontend Setup

The frontend is a Next.js application.

1.  **Navigate to the frontend directory:**
    ```bash
    cd frontend
    ```

2.  **Install dependencies:**
    ```bash
    npm install
    ```

3.  **Start the frontend development server:**
    ```bash
    npm run dev
    ```

    The frontend development server will start on `http://localhost:3333`.

4.  **Open the application:**
    Open your browser and navigate to `http://localhost:3333` to see the application in action. The frontend is configured to communicate with the backend API running on `http://localhost:5000`.
