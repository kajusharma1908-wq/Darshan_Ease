# DarshanEase

DarshanEase is a full-stack MERN application for discovering temples, booking darshan slots, viewing tickets, making donations, and managing temple operations. It includes separate user and administrator experiences with JWT-based authentication and role-based access control.

## Table of Contents

- [Features](#features)
- [Technology Stack](#technology-stack)
- [Project Structure](#project-structure)
- [Prerequisites](#prerequisites)
- [Installation and Setup](#installation-and-setup)
- [Environment Variables](#environment-variables)
- [Running the Project](#running-the-project)
- [Database Seeding](#database-seeding)
- [Demo Accounts](#demo-accounts)
- [Application Routes](#application-routes)
- [API Overview](#api-overview)
- [Booking Workflow](#booking-workflow)
- [Available Scripts](#available-scripts)
- [Security and Payment Notes](#security-and-payment-notes)
- [Development Notes](#development-notes)

## Features

### User Features

- Create an account and log in with email and password.
- Browse temples and view temple details, locations, timings, costs, and images.
- Favorite temples for quick access.
- Add ratings and reviews for temples.
- Select a visit date and view available darshan slots.
- Reserve a slot for one or more devotees.
- Enter devotee name, age, and gender before confirming a booking.
- View personal bookings and ticket details.
- Generate and display a unique ticket code.
- Cancel a booking and automatically restore reserved seat capacity.
- Make donations through the donation page.

### Admin Features

- Dedicated administrator login and dashboard.
- View platform statistics and chart-based summaries.
- Manage temple records, descriptions, timings, costs, and images.
- Upload up to ten temple images through the admin panel.
- View and manage bookings.
- View and manage donations.
- Change user roles between `user`, `organizer`, and `admin`.
- Prevent administrators from removing their own admin access.
- Track audit events for important administrative actions.

### Slot Management

- Automatically creates slot records for a temple and selected date.
- Generates slots from temple opening and closing times in two-hour windows.
- Uses a default set of slots when temple timings are invalid or unavailable.
- Tracks `bookedCount`, `maxCapacity`, and remaining capacity.
- Prevents overbooking by updating slot capacity atomically.
- Rolls booking capacity back if ticket creation fails.

## Technology Stack

### Frontend

- React 19
- React Router DOM 7
- Axios
- Bootstrap 5
- Chart.js and React Chart.js 2
- React Toastify
- React Slick and Slick Carousel
- QRCode React
- Create React App

### Backend

- Node.js
- Express 5
- MongoDB
- Mongoose 9
- JSON Web Tokens
- bcryptjs
- Multer
- CORS
- dotenv
- Morgan

## Project Structure

```text
DarshanEase/
├── client/
│   ├── public/
│   └── src/
│       ├── components/       # Navigation and route protection components
│       ├── context/          # Authentication-related client context
│       ├── pages/
│       │   └── admin/        # Administrator pages
│       ├── services/         # Axios API configuration
│       ├── App.js            # Frontend route configuration
│       └── index.js          # React entry point
├── server/
│   ├── config/               # MongoDB configuration
│   ├── controllers/          # Request handling and business logic
│   ├── middleware/           # JWT authentication and role authorization
│   ├── models/               # Mongoose schemas
│   ├── routes/               # Express API route definitions
│   ├── utils/                # Slot and audit utilities
│   ├── seed.js               # Demo data seeder
│   └── server.js             # Express server entry point
└── README.md
```

## Prerequisites

- Node.js 18 or newer
- npm
- MongoDB Community Server or MongoDB Atlas
- A modern web browser

## Installation and Setup

Clone the repository:

```bash
git clone https://github.com/kajusharma1908-wq/Darshan_Ease.git
cd Darshan_Ease
```

Install frontend dependencies:

```bash
cd client
npm install
```

Install backend dependencies:

```bash
cd ../server
npm install
```

## Environment Variables

Create a `.env` file inside the `server` directory.

```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/darshanEase
JWT_SECRET=replace_with_a_long_random_secret
```

For MongoDB Atlas, use an Atlas connection string as `MONGO_URI`.

If `MONGO_URI` is not provided, the backend uses:

```text
mongodb://127.0.0.1:27017/darshanEase
```

If `JWT_SECRET` is not provided, the application currently falls back to a development secret. A strong secret must be configured before production use.

## Running the Project

Start MongoDB first.

Start the backend:

```bash
cd server
npm start
```

The backend is available at:

```text
http://localhost:5000
```

Start the frontend in a separate terminal:

```bash
cd client
npm start
```

The frontend is available at:

```text
http://localhost:3000
```

For backend development with automatic restarts:

```bash
cd server
npm run dev
```

## Database Seeding

The project includes a MongoDB seed script that creates demo temples, users, bookings, donations, reviews, and audit records.

Run it from the `server` directory:

```bash
node seed.js
```

The seeder prints the demo login credentials after completing.

## Demo Accounts

| Role | Email | Password |
|---|---|---|
| Admin | admin@darshanease.com | Admin@123 |
| User | riya@darshanease.com | User@123 |
| User | arjun@darshanease.com | User@123 |
| Organizer | organizer@darshanease.com | Organizer@123 |

These credentials are intended for local development and demonstration only.

## Application Routes

### Public and User Routes

| Path | Description |
|---|---|
| `/home` | Application home page |
| `/login` | User login |
| `/register` | Account registration |
| `/temples` | Temple directory |
| `/temple/:id` | Temple details, reviews, and favorites |
| `/booking` | Darshan slot and devotee booking form |
| `/account` | Logged-in user's bookings |
| `/ticket/:id` | Individual ticket details |
| `/donate` | Donation page |
| `/access-denied` | Access denied page |

### Administrator Routes

| Path | Description |
|---|---|
| `/admin/login` | Administrator login |
| `/admin/dashboard` | Platform overview and statistics |
| `/admin/my-temple` | Temple management |
| `/admin/donations` | Donation management |
| `/admin/bookings` | Booking management |
| `/admin/users` | User role management |

## API Overview

The backend API is served below `http://localhost:5000/api`.

| Resource | Base Path | Authentication |
|---|---|---|
| Authentication | `/api/auth` | Public register/login |
| Temples | `/api/temples` | Public reads; protected admin writes |
| Bookings | `/api/bookings` | Protected; availability endpoint is public |
| Donations | `/api/donations` | Protected |
| Dashboard | `/api/dashboard` | Protected |
| Administrator | `/api/admin` | Protected administrator routes |
| Favorites | `/api/favorites` | Protected |

### Major Endpoints

```text
POST   /api/auth/register
POST   /api/auth/login
POST   /api/auth/admin/login

GET    /api/temples
GET    /api/temples/:id
GET    /api/temples/:id/reviews
POST   /api/temples/:id/reviews
PATCH  /api/temples/:id/favorite

GET    /api/bookings/availability
POST   /api/bookings
GET    /api/bookings
GET    /api/bookings/:id
PATCH  /api/bookings/:id/cancel

POST   /api/donations
POST   /api/donations/payment/create-order
POST   /api/donations/payment/verify
GET    /api/donations

GET    /api/dashboard
GET    /api/dashboard/stats

GET    /api/admin/users
PATCH  /api/admin/users/:id/role
GET    /api/admin/temples
POST   /api/admin/temples
PUT    /api/admin/temples/:id
DELETE /api/admin/temples/:id
```

Protected requests use:

```text
Authorization: Bearer <JWT_TOKEN>
```

## Booking Workflow

1. A user signs in or creates an account.
2. The user selects a temple and visit date.
3. The backend creates or retrieves darshan slot records for that date.
4. Available capacity is returned for every generated slot.
5. The user adds one or more devotee details.
6. The backend atomically reserves the required seats.
7. A booking document and unique ticket code are created.
8. The ticket can be viewed from the account or ticket page.
9. Cancelling the booking changes its status and restores the reserved seats.

## Available Scripts

### Frontend

Run from `client/`:

```bash
npm start        # Start development server
npm run build    # Create production build
npm test         # Run configured CRA tests
```

### Backend

Run from `server/`:

```bash
npm start        # Start server with Node.js
npm run dev      # Start server with Nodemon
node seed.js     # Seed demo data
```

## Security and Payment Notes

- Passwords are hashed using bcryptjs.
- Protected routes verify JWT tokens and resolve the current user from MongoDB.
- Administrative routes require the `admin` role.
- Do not commit `.env` files or real credentials.
- Configure `JWT_SECRET` with a strong random value outside development.
- The current donation payment implementation is a mock/local flow. It does not verify a real RazorPay or other payment gateway signature.
- `createDonationPayment` creates a pending donation and mock order data.
- `verifyDonationPayment` currently marks the donation as paid after checking ownership.
- Real payment integration requires provider checkout creation, signed verification, webhook handling, idempotency, and server-side payment status reconciliation.
- Configure restricted CORS origins and production-ready security middleware before deployment.

## Development Notes

- The frontend API base URL is currently configured for `http://localhost:5000/api`.
- Uploaded temple images are served by the backend under `/images`.
- The default MongoDB database name is `darshanEase`.
- The frontend stores the JWT and role in browser `localStorage`.
- The repository currently includes a basic CRA test file that should be expanded with application-specific authentication, booking, and role tests.
- The production frontend build can be generated with `npm run build` inside `client/`.
