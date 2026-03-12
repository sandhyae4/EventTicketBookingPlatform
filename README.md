# Event Ticketing & Booking Platform

A full-stack event booking system with real-time seat selection, payment webhooks, and transactional booking logic.

## Features

- User authentication with email verification
- Organizer and attendee roles
- Event creation and management
- Real-time seat selection
- Transactional booking with MongoDB transactions
- Payment webhook simulation
- Booking cancellation and refunds
- Event analytics dashboard
- File uploads for event images
- Background workers for seat lock management

## Tech Stack

### Backend
- Node.js + Express
- MongoDB with Mongoose
- Socket.IO for real-time updates
- JWT authentication
- Nodemailer for emails
- Multer for file uploads

### Frontend
- React 18
- React Router v6
- Redux Toolkit with RTK Query
- Zustand for local state
- Socket.IO client
- Vite

## Setup Instructions

### Prerequisites
- Node.js (v18 or higher)
- MongoDB Atlas account (or local MongoDB)
- Gmail account for email service

### Backend Setup

1. Navigate to backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Create `.env` file:
```bash
copy .env.example .env
```

4. Update `.env` with your credentials:
```
PORT=5000
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key_min_32_chars
JWT_EXPIRE=7d
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USER=your_email@gmail.com
EMAIL_PASS=your_gmail_app_password
CLIENT_URL=http://localhost:5173
NODE_ENV=development
```

5. Start the backend server:
```bash
npm run dev
```

Backend will run on http://localhost:5000

### Frontend Setup

1. Open new terminal and navigate to frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

Frontend will run on http://localhost:5173

## Usage

### 1. Register an Account
- Go to http://localhost:5173/register
- Choose role: Attendee or Organizer
- Check email for verification link (check console if email not configured)

### 2. Login
- Use verified credentials to login

### 3. For Organizers
- Access Dashboard
- Create new events with images
- View event analytics
- Manage events

### 4. For Attendees
- Browse events
- View event details
- Select seats in real-time
- Book tickets
- View bookings
- Cancel bookings

## API Endpoints

### Authentication
- POST `/api/auth/register` - Register user
- POST `/api/auth/login` - Login
- GET `/api/auth/verify/:token` - Verify email
- POST `/api/auth/forgot-password` - Request password reset
- POST `/api/auth/reset-password/:token` - Reset password

### Events
- GET `/api/events` - Get all events
- GET `/api/events/:id` - Get event details
- POST `/api/events` - Create event (organizer)
- PUT `/api/events/:id` - Update event (organizer)
- DELETE `/api/events/:id` - Delete event (organizer)
- GET `/api/events/:id/analytics` - Get event analytics (organizer)

### Bookings
- POST `/api/bookings` - Create booking
- GET `/api/bookings/my-bookings` - Get user bookings
- GET `/api/bookings/:id` - Get booking details
- POST `/api/bookings/:id/cancel` - Cancel booking

### Webhooks
- POST `/api/webhook/payment` - Payment webhook
- POST `/api/webhook/simulate-payment` - Simulate payment (testing)

## Testing Payment Flow

1. Create a booking (status will be 'pending')
2. Use simulate payment endpoint:
```bash
POST http://localhost:5000/api/webhook/simulate-payment
{
  "bookingId": "your_booking_id",
  "status": "completed",
  "amount": 100
}
```
3. Booking status will change to 'confirmed' and tickets will be generated

## MongoDB Transactions

The platform uses MongoDB transactions for:
- Booking creation with seat locking
- Payment processing with booking confirmation
- Booking cancellation with seat release

## Background Workers

- Releases stale seat locks after 10 minutes
- Cancels pending bookings after 15 minutes
- Runs every 5 minutes

## Real-time Features

- Seat availability updates via Socket.IO
- Multiple users can see seat selections in real-time

## Security Features

- Helmet for security headers
- MongoDB sanitization
- Rate limiting
- JWT authentication
- Password hashing with bcrypt
- CORS protection

## Project Structure

```
backend/
├── src/
│   ├── config/         # Database and environment config
│   ├── models/         # Mongoose schemas
│   ├── controllers/    # Route controllers
│   ├── routes/         # API routes
│   ├── middleware/     # Auth and error handling
│   ├── services/       # Business logic
│   ├── workers/        # Background jobs
│   └── utils/          # Helper functions

frontend/
├── src/
│   ├── api/           # RTK Query API
│   ├── app/           # Redux store
│   ├── components/    # Reusable components
│   ├── context/       # React context
│   ├── hooks/         # Custom hooks
│   ├── pages/         # Page components
│   ├── routes/        # Route configuration
│   ├── store/         # Zustand store
│   └── utils/         # Utilities
```

## Notes

- Email verification links will be logged to console if email is not configured
- Use MongoDB Atlas for cloud database or local MongoDB
- For Gmail, use App Password (not regular password)
- Seat locks expire after 10 minutes
- Pending bookings auto-cancel after 15 minutes

## License

MIT
