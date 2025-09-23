# Blog Platform

React.js frontend with Node.js/Express backend.

## Prerequisites

- Node.js (v14+)
- npm/yarn
- MongoDB

## Installation

### Clone Repository
```bash
git clone "https://github.com/gaganpandey1005/Blog-post.git"
git pull origin frontend
```

### Frontend Setup
```bash
cd frontend
npm install
npm start
```

## Run Application

1. Start MongoDB service
2. Run backend: `npm run dev` (port 5000)
3. Run frontend: `npm start` (port 3000)

## API Endpoints

- `POST /api/user/register`
- `POST /api/user/login`
- `GET /api/blog?page=1&limit=10`
- `POST /api/blog`
- `PUT /api/blog/:id`
- `DELETE /api/blog/:id`