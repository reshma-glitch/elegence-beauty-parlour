# Beauty Parlour Management System (MERN)

A beginner-friendly full-stack MERN project with:
- JWT authentication
- Beauty services list
- Booking system
- Simple admin dashboard

## Project Structure

```
backend/
  models/
  routes/
  controllers/
  middleware/
  server.js

frontend/
  src/
    components/
    pages/
    services/
    utils/
    App.js
```

## Step 1: Backend Setup

```bash
cd backend
npm install
npm run dev
```

Backend runs on `http://localhost:5000`.

### Backend APIs
- `POST /api/auth/signup`
- `POST /api/auth/login`
- `GET /api/services`
- `POST /api/bookings`
- `GET /api/bookings/my`
- `GET /api/bookings` (admin)
- `DELETE /api/bookings/:id` (admin)

Admin email is hardcoded as: `admin@beauty.com`.

## Step 2: Frontend Setup

```bash
cd frontend
npm install
npm start
```

Frontend runs on `http://localhost:3000`.

## Notes
- JWT token is stored in browser localStorage.
- Passwords are hashed with bcrypt.
- Services are seeded automatically when backend starts and DB is empty.
