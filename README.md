# Social Feed

A full-stack social feed application where users can register, log in, create posts, edit their own posts, and delete their own posts.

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

- User registration
- User login
- JWT authentication
- Create posts
- View posts
- Edit own posts
- Delete own posts
- Post ownership authorization
- Pagination
- Input validation
- Responsive UI
- Database migrations

## Project Structure

```text
social-feed/
├── client/
└── server/
    ├── migrations/
    │   ├── 001_create_users.sql
    │   └── 002_create_posts.sql
    └── src/
```

## Setup

### 1. Clone the Repository

```bash
git clone <repository-url>
cd social-feed
```

### 2. Create the Database

Create the MySQL database:

```sql
CREATE DATABASE social_feed;
USE social_feed;
```

Run the migration files in order:

```text
server/migrations/001_create_users.sql
server/migrations/002_create_posts.sql
```

The users migration must run first because the posts table has a foreign key that references the users table.

### 3. Backend Setup

Go to the server directory:

```bash
cd server
```

Install dependencies:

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

### 4. Frontend Setup

Open another terminal and go to the client directory:

```bash
cd client
```

Install dependencies:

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

## Authentication

The application uses JWT access tokens for authentication.

Protected post actions require a valid JWT, and users can only edit or delete their own posts.

The access token is currently stored in React state. Refreshing the browser clears the token and requires the user to log in again.

## Database

The project includes SQL migration files for recreating the database structure:

```text
server/migrations/
├── 001_create_users.sql
└── 002_create_posts.sql
```

The `posts.user_id` foreign key references `users.id` and uses `ON DELETE CASCADE`, so deleting a user also deletes their posts.
