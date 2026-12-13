# Employee Management System

A Java 17 + Spring Boot + MongoDB Atlas employee CRUD application with a responsive HTML/CSS/JavaScript dashboard.

## Features
- Add, view, edit and delete employees
- Dashboard totals for employees, active employees and departments
- MongoDB persistence
- Render Docker deployment support

## Run locally
1. Install Java 17 and Maven.
2. Set the environment variable `MONGODB_URI` to your MongoDB connection string.
3. In this folder run: `mvn spring-boot:run`
4. Open http://localhost:8080

For local MongoDB, the default connection is `mongodb://localhost:27017/employee_db`.

## MongoDB Atlas
Create a database user and a database named `employee_db`. In Atlas Network Access, allow the Render service to connect (for a beginner deployment you can temporarily allow `0.0.0.0/0`; use a strong database password and never publish the URI). Copy the Atlas connection string and replace `<password>` with the database user's password.

## Deploy to Render
1. Push this folder to a GitHub repository.
2. In Render choose **New + → Blueprint** and connect that repository.
3. Render reads `render.yaml`. Set the `MONGODB_URI` environment variable to your Atlas connection string when prompted.
4. Deploy. Open the `onrender.com` URL Render gives you.

## Important
- Do not commit database passwords or `.env` files to GitHub.
- This is a learning/demo CRUD project. It does not include real user authentication or production-grade role permissions.
