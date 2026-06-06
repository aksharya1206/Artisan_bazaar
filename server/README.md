Artisan Bazaar - Backend

Run the Express API for authentication.

Steps:

1. Install dependencies:

```
cd server
npm install
```

2. Create `.env` from `.env.example` and update `MONGO_URI` and `JWT_SECRET`.

3. Run in development:

```
npm run dev
```

API endpoints:
- POST `/api/auth/register` { name, email, password, role, profile_image }
- POST `/api/auth/login` { email, password }
- POST `/api/auth/logout`
- GET `/api/auth/profile` (requires `Authorization: Bearer <token>`)
