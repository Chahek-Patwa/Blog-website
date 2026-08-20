# The Ink – Full Stack Blog Platform

The Ink is a full-stack blog application that allows users to create, read, update, and delete stories. It is built using a React frontend and a Spring Boot backend, with MongoDB used for data storage.

The project demonstrates a complete real-world architecture including authentication, REST APIs, DTO-based communication, and a dynamic frontend interface.

---

## Overview

The Ink provides a platform where users can:

* Register and log in
* Create and publish blog posts
* View all posts and individual stories
* Update or delete their own content

The system follows a client-server architecture:

* React handles the UI and routing
* Spring Boot handles APIs and business logic
* MongoDB stores user and post data

---

## Tech Stack

### Frontend

* React
* React Router
* JavaScript (ES6+)
* CSS

### Backend

* Spring Boot
* Java
* REST API
* DTO (Data Transfer Object) pattern

### Database

* MongoDB

### Other

* LocalStorage for session persistence
* Token-based authentication (Bearer token)

---

## Project Structure

```id="structure_main"
the-ink/
│── frontend/
│   │── index.html
│   │── src/
│   │   │── main.jsx
│   │   │── App.jsx
│   │   │── Navbar.jsx
│   │   │── Home.jsx
│   │   │── Login.jsx
│   │   │── Register.jsx
│   │   │── CreatePost.jsx
│   │   │── PostDetail.jsx
│   │   │── DarkVeil.jsx
│   │   │── api.js
│
│── backend/
│   │── Controller/
│   │   │── AuthController.java
│   │   │── PostController.java
│   │── Model/
│   │   │── Post.java
│   │   │── User.java
│   │── dto/
│   │   │── PostRequest.java
│   │   │── PostResponse.java
│   │   │── RegisterRequest.java
│   │   │── UserResponse.java
│   │── Service/
│
│── README.md
```

---

## Architecture

### Frontend

* Built using React with component-based structure
* Routing handled using React Router
* Authentication state stored in localStorage
* API communication handled through a centralized helper

### Backend

* Controllers expose REST endpoints
* Service layer processes business logic
* DTOs handle structured request/response mapping
* MongoDB stores application data

---

## Database Design

### Post Collection

* id (String)
* title (String)
* content (String)
* authorUsername (String)
* createdAt (String)

### User Collection

* id (String)
* name (String)
* email (String)
* password (String)
* createdAt (DateTime)

---

## Authentication Flow

1. User registers via `/api/auth/register`
2. User logs in via `/api/auth/login`
3. Backend returns a response (token or message)
4. Token is stored in localStorage
5. Token is included in Authorization headers for protected requests

---

## API Configuration

Base URL:

```id="api_base"
http://13.234.240.105:8080/api
```

### Headers

```id="api_headers"
{
  "Content-Type": "application/json",
  "Authorization": "Bearer <token>"
}
```

---

## API Endpoints

### Authentication

* `POST /api/auth/register`
* `POST /api/auth/login`

### Posts

* `GET /api/posts` – Get all posts
* `GET /api/posts/{id}` – Get post by ID
* `POST /api/posts` – Create post
* `PUT /api/posts/{id}` – Update post
* `DELETE /api/posts/{id}` – Delete post

---

## Data Transfer Objects (DTOs)

### PostRequest

* title
* content

### PostResponse

* id
* title
* content
* authorId
* createdAt

### RegisterRequest

* name
* email
* password

### UserResponse

* id
* name
* email
* createdAt

DTOs are used to separate internal database models from external API responses.

---

## Key Features

### 1. Authentication

* User registration and login
* Token-based session management
* Protected routes for creating posts

### 2. Post Management

* Create, view, update, and delete posts
* Ownership-based deletion logic

### 3. Routing

* Dynamic routing using React Router
* Protected routes using conditional rendering

### 4. UI Behavior

* Dynamic navbar based on authentication state
* Background UI using layered components
* Clean and readable post layout

### 5. API Handling

* Centralized API utility file
* Handles both JSON and text responses
* Automatically attaches authorization headers

---

## Application Flow

```id="flow_main"
User → React UI → API Request → Spring Controller → Service Layer → MongoDB → Response → UI Update
```

---

## How to Run

### Frontend

```bash id="run_frontend"
npm install
npm run dev
```

Runs on:

```id="frontend_url"
http://localhost:5173
```

---

### Backend

```bash id="run_backend"
mvn spring-boot:run
```

Runs on:

```id="backend_url"
http://localhost:8080
```

---

## Example User Flow

1. User registers an account
2. Logs in and receives token
3. Token is stored in localStorage
4. User creates a new blog post
5. Posts are fetched and displayed on homepage
6. User can update or delete their own posts

---

## Important Notes

* Backend supports cross-origin requests using `@CrossOrigin`
* Some API responses may return text instead of JSON; frontend handles fallback parsing
* Authorization token is required for protected endpoints
* MongoDB is used as the primary database

---

## Future Improvements

* Rich text editor for writing posts
* Comment and like functionality
* User profile pages
* Search and filtering system
* Improved authentication with JWT validation and refresh tokens
* Deployment using cloud services

---

## Author

Chahek
Engineering Student

---

## Summary

The Ink is a full-stack blogging platform that integrates React, Spring Boot, and MongoDB to provide a complete content management system. It demonstrates practical implementation of authentication, REST APIs, frontend routing, and scalable backend design.
