# Social Feed

A full-stack social media application where users can register, log in, create posts, view a newsfeed, and manage their own posts.

## Tech Stack

### Frontend

- React
- Vite
- JavaScript
- CSS

### Backend

- Node.js
- Express.js
- MySQL
- JWT
- bcrypt

## Features

### Users

- Create users
- View users
- Update users
- Delete users

### Posts

- Create posts
- View all posts
- View a single post
- Edit own posts
- Delete own posts
- Display author information
- Posts ordered by newest first

### Newsfeed

- Paginated newsfeed
- Loading state
- Error state
- Empty state
- Responsive interface

### Security

- JWT authentication
- Password hashing with bcrypt
- Protected post operations
- Post ownership authorization
- Input validation
- Appropriate HTTP error responses

## Project Structure

```text
social-feed/
├── client/
│   └── src/
│
└── server/
    ├── migrations/
    │   ├── 001_create_users.sql
    │   └── 002_create_posts.sql
    └── src/
```

## Prerequisites

Make sure the following are installed:

- Node.js
- npm
- MySQL

## Setup

### 1. Clone the Repository

```bash
git clone <repository-url>
cd social-feed
```

### 2. Create the Database

Create and select the MySQL database:

```sql
CREATE DATABASE social_feed;
USE social_feed;
```

Run the migration files in this order:

```text
server/migrations/001_create_users.sql
server/migrations/002_create_posts.sql
```

The users migration must run first because the posts table contains a foreign key that references the users table.

### 3. Backend Setup

Go to the server directory:

```bash
cd server
```

Install the dependencies:

```bash
npm install
```

Create a `.env` file inside the `server` directory:

```env
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_mysql_password
DB_NAME=social_feed
DB_PORT=3306
PORT=3000
JWT_SECRET=your_jwt_secret
```

Start the backend:

```bash
npm run dev
```

The backend will run on:

```text
http://localhost:3000
```

### 4. Frontend Setup

Open another terminal and go to the client directory:

```bash
cd client
```

Install the dependencies:

```bash
npm install
```

Create a `.env` file inside the `client` directory:

```env
VITE_API_URL=http://localhost:3000
```

Start the frontend:

```bash
npm run dev
```

Vite will display the local frontend URL in the terminal.

## API Endpoints

### Users

```text
POST   /api/users
GET    /api/users
GET    /api/users/:id
PATCH  /api/users/:id
DELETE /api/users/:id
```

### Authentication

```text
POST /api/auth/login
```

### Posts

```text
GET    /api/posts
GET    /api/posts/:id
POST   /api/posts
PATCH  /api/posts/:id
DELETE /api/posts/:id
```

Post creation, updating, and deletion require authentication.

Protected requests send the access token using:

```text
Authorization: Bearer <access_token>
```

## Pagination

The newsfeed uses server-side pagination so all posts are not loaded from the database at once.

Example:

```text
GET /api/posts?page=1&limit=10
```

## Database

The project includes SQL migration files for recreating the database structure:

```text
server/migrations/
├── 001_create_users.sql
└── 002_create_posts.sql
```

The `posts.user_id` foreign key references `users.id`.

Deleting a user also deletes their associated posts through `ON DELETE CASCADE`.

## Authentication and Authorization

Passwords are hashed using bcrypt before being stored in the database.

After a successful login, the backend returns a JWT access token.

The access token identifies the authenticated user and is required for protected post operations.

Users can only update or delete posts that they own.

## Assumptions and Limitations

- Authentication was implemented as a bonus feature.
- The JWT access token is currently stored in React state.
- Refresh tokens are not implemented.
- Refreshing the browser clears the access token and requires the user to log in again.
- Like/unlike, image uploads, search, and filtering are not implemented because they are optional bonus features.
