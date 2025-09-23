# Blog Platform Backend

Node.js/Express backend with MongoDB.

## Prerequisites

- Node.js (v14+)
- npm
- MongoDB

## Installation

### Clone Repository
```bash
git clone "https://github.com/gaganpandey1005/Blog-post.git"
cd blog-platform/backend
```

### Install Dependencies
```bash
npm install
```

### Environment Setup
Create `.env` file:
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/blog-platform
JWT_SECRET=your-jwt-secret-key
CORS_ORIGIN=http://localhost:3000
```

## Run Backend

### Development Mode
```bash
npx nodemon server.js
```

### Production Mode
```bash
node server.js
```

Server runs on `http://localhost:5000`

## Dependencies
- express - Web framework
- mongoose - MongoDB ODM
- bcrypt - Password hashing
- jsonwebtoken - JWT authentication
- cors - Cross-origin requests
- cookie-parser - Cookie parsing
- dotenv - Environment variables

## API Endpoints
- `POST /api/user/register`
- `POST /api/user/login`
- `GET /api/blog?page=1&limit=10`
- `POST /api/blog`
- `PUT /api/blog/:id`
- `DELETE /api/blog/:id`