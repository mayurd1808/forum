# Threadly Discussion Forum

Threadly is a modern full-stack discussion forum built with React, Tailwind CSS, Node.js, Express, and MongoDB. It includes secure JWT authentication, protected routes, category-based posts, comments and replies, image uploads, search, pagination, user profiles, dark/light mode, and an admin moderation panel.

## Features

- Account registration and login with bcrypt password hashing
- JWT-protected frontend routes and backend APIs
- MongoDB schemas for users, categories, posts, and comments
- Create, edit, delete, search, filter, and like posts
- Threaded comments and reply support
- User profile pages, avatar uploads, and activity counters
- Admin dashboard for user moderation and content controls
- Responsive React UI with Tailwind CSS and dark/light mode
- Local image upload support with a Cloudinary-ready config file
- Deployment-ready configuration for Vercel and Render

## Project Structure

```text
.
├── backend
│   ├── src
│   │   ├── config
│   │   ├── controllers
│   │   ├── middleware
│   │   ├── models
│   │   ├── routes
│   │   ├── utils
│   │   ├── app.js
│   │   ├── seed.js
│   │   └── server.js
│   └── package.json
├── frontend
│   ├── src
│   │   ├── api
│   │   ├── components
│   │   ├── context
│   │   ├── pages
│   │   └── App.jsx
│   └── package.json
├── render.yaml
└── package.json
```

## Local Setup

### 1. Install dependencies

```bash
npm run install:all
```

### 2. Configure environment variables

Create `backend/.env` from `backend/.env.example`:

```env
NODE_ENV=development
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/discussion_forum
JWT_SECRET=replace_with_a_long_random_secret
JWT_EXPIRES_IN=7d
CLIENT_URL=http://localhost:5173
UPLOAD_DRIVER=local
```

Create `frontend/.env` from `frontend/.env.example`:

```env
VITE_API_URL=http://localhost:5000/api
```

### 3. Start MongoDB

Use a local MongoDB service or a MongoDB Atlas connection string in `MONGO_URI`.

### 4. Seed categories and an admin account

```bash
npm run seed --prefix backend
```

Default admin:

```text
Email: admin@example.com
Password: AdminPass123
```

Change this password immediately in a real deployment.

### 5. Run the app

```bash
npm run dev
```

Frontend: `http://localhost:5173`  
Backend: `http://localhost:5000`

## API Overview

### Auth

- `POST /api/auth/register`
- `POST /api/auth/login`
- `GET /api/auth/me`

### Posts

- `GET /api/posts?page=1&search=query&category=general`
- `GET /api/posts/:slug`
- `POST /api/posts`
- `PUT /api/posts/:id`
- `DELETE /api/posts/:id`
- `POST /api/posts/:id/like`

### Comments

- `GET /api/comments/post/:postId`
- `POST /api/comments/post/:postId`
- `DELETE /api/comments/:id`
- `POST /api/comments/:id/like`

### Admin

- `GET /api/admin/dashboard`
- `GET /api/admin/users`
- `PATCH /api/admin/users/:id`
- `PATCH /api/admin/posts/:id`

## Deployment

### Backend on Render or Railway

1. Create a web service from the `backend` folder.
2. Set build command to `npm install`.
3. Set start command to `npm start`.
4. Add environment variables:
   - `NODE_ENV=production`
   - `MONGO_URI`
   - `JWT_SECRET`
   - `JWT_EXPIRES_IN=7d`
   - `CLIENT_URL=https://your-frontend-domain.vercel.app`

### Frontend on Vercel

1. Import the repository.
2. Set the root directory to `frontend`.
3. Add `VITE_API_URL=https://your-backend-domain.onrender.com/api`.
4. Deploy.

## Production Notes

- Use MongoDB Atlas for production storage.
- Use a long random `JWT_SECRET`.
- Local uploads work for development, but production file storage should use Cloudinary, S3, or another persistent object store.
- Keep admin credentials private and rotate seeded credentials.
- Add email verification and password reset for a public production launch.
