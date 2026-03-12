# SETUP GUIDE - Event Ticketing Platform

## Step-by-Step Installation

### Step 1: Install Backend Dependencies

Open terminal in the project root and run:

```bash
cd backend
npm install
```

### Step 2: Configure Backend Environment

1. Copy the example environment file:
```bash
copy .env.example .env
```

2. Open `.env` file and update these values:

**MongoDB Setup:**
- Go to https://www.mongodb.com/cloud/atlas
- Create free account and cluster
- Click "Connect" → "Connect your application"
- Copy connection string
- Replace `<password>` with your database password
- Paste in `MONGODB_URI`

**JWT Secret:**
- Generate a random string (min 32 characters)
- Update `JWT_SECRET`

**Email Setup (Gmail):**
- Go to Google Account settings
- Enable 2-Factor Authentication
- Generate App Password: https://myaccount.google.com/apppasswords
- Use your Gmail in `EMAIL_USER`
- Use App Password in `EMAIL_PASS`

Example `.env`:
```
PORT=5000
MONGODB_URI=mongodb+srv://myuser:mypassword@cluster0.xxxxx.mongodb.net/eventbooking?retryWrites=true&w=majority
JWT_SECRET=my_super_secret_key_at_least_32_characters_long
JWT_EXPIRE=7d
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USER=myemail@gmail.com
EMAIL_PASS=abcd efgh ijkl mnop
CLIENT_URL=http://localhost:5173
NODE_ENV=development
```

### Step 3: Start Backend Server

```bash
npm run dev
```

You should see:
```
Server running on port 5000
MongoDB Connected: cluster0-xxxxx.mongodb.net
Background workers started
```

### Step 4: Install Frontend Dependencies

Open NEW terminal window:

```bash
cd frontend
npm install
```

### Step 5: Start Frontend Server

```bash
npm run dev
```

You should see:
```
VITE v5.x.x  ready in xxx ms

➜  Local:   http://localhost:5173/
```

### Step 6: Access the Application

Open browser and go to: **http://localhost:5173**

## First Time Usage

### 1. Register as Organizer

1. Click "Register"
2. Fill form:
   - Name: John Organizer
   - Email: organizer@test.com
   - Password: password123
   - Role: **Organizer**
3. Click "Register"
4. Check email for verification link (or check backend console logs)
5. Click verification link

### 2. Register as Attendee

1. Click "Register"
2. Fill form:
   - Name: Jane Attendee
   - Email: attendee@test.com
   - Password: password123
   - Role: **Attendee**
3. Click "Register"
4. Verify email

### 3. Create Event (as Organizer)

1. Login as organizer
2. Go to Dashboard
3. Click "Create New Event"
4. Fill event details:
   - Title: Summer Music Festival
   - Description: Amazing outdoor concert
   - Date: Select future date
   - Venue: Central Park
   - Category: Music
   - Total Seats: 50
   - Price: 25
   - Upload image (optional)
5. Click "Create Event"

### 4. Book Tickets (as Attendee)

1. Login as attendee
2. Browse events
3. Click on event
4. Click "Book Tickets"
5. Select seats (click on seat numbers)
6. Click "Confirm Booking"
7. Booking created with status "pending"

### 5. Simulate Payment

Use API tool (Postman/Thunder Client) or curl:

```bash
curl -X POST http://localhost:5000/api/webhook/simulate-payment \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -d '{
    "bookingId": "YOUR_BOOKING_ID",
    "status": "completed",
    "amount": 50
  }'
```

Replace:
- `YOUR_TOKEN`: Get from localStorage after login
- `YOUR_BOOKING_ID`: Get from booking response

### 6. View Confirmed Booking

1. Go to "My Bookings"
2. See booking status changed to "confirmed"
3. Tickets generated

## Testing Features

### Real-time Seat Updates

1. Open two browser windows
2. Login as different users
3. Both navigate to same event seat selection
4. Select seats in one window
5. See updates in other window (via Socket.IO)

### Booking Cancellation

1. Go to "My Bookings"
2. Click on a confirmed booking
3. Click "Cancel Booking"
4. Seats released back to available

### Event Analytics (Organizer)

1. Login as organizer
2. Go to Dashboard
3. View event analytics
4. See bookings, revenue, seat stats

## Troubleshooting

### Backend won't start

**Error: "Cannot connect to MongoDB"**
- Check MongoDB URI is correct
- Ensure IP whitelist in MongoDB Atlas (allow 0.0.0.0/0 for testing)
- Check internet connection

**Error: "Port 5000 already in use"**
- Change PORT in .env to 5001
- Update frontend proxy in vite.config.js

### Frontend won't start

**Error: "Cannot find module"**
- Delete node_modules folder
- Run `npm install` again

**Error: "Network Error"**
- Ensure backend is running on port 5000
- Check browser console for CORS errors

### Email not sending

- Verify Gmail App Password is correct
- Check 2FA is enabled on Google account
- Emails will be logged to backend console if sending fails

### Seats not updating in real-time

- Check Socket.IO connection in browser console
- Ensure both backend and frontend are running
- Check firewall/antivirus not blocking WebSocket

## API Testing with Postman

Import these endpoints:

**Register:**
```
POST http://localhost:5000/api/auth/register
Body: {
  "name": "Test User",
  "email": "test@test.com",
  "password": "password123",
  "role": "attendee"
}
```

**Login:**
```
POST http://localhost:5000/api/auth/login
Body: {
  "email": "test@test.com",
  "password": "password123"
}
```

**Get Events:**
```
GET http://localhost:5000/api/events
```

**Create Booking:**
```
POST http://localhost:5000/api/bookings
Headers: Authorization: Bearer YOUR_TOKEN
Body: {
  "eventId": "EVENT_ID",
  "seats": ["S1", "S2"],
  "idempotencyKey": "unique-key-123"
}
```

## Production Deployment

### Backend (Heroku/Railway/Render)

1. Set environment variables
2. Change NODE_ENV to "production"
3. Update CLIENT_URL to production frontend URL
4. Deploy

### Frontend (Vercel/Netlify)

1. Update API base URL in apiSlice.js
2. Build: `npm run build`
3. Deploy dist folder

## Support

For issues:
1. Check backend console logs
2. Check browser console
3. Verify all environment variables
4. Ensure MongoDB connection is active
5. Test API endpoints with Postman

## Quick Start Commands

**Terminal 1 (Backend):**
```bash
cd backend
npm install
copy .env.example .env
# Edit .env with your credentials
npm run dev
```

**Terminal 2 (Frontend):**
```bash
cd frontend
npm install
npm run dev
```

**Browser:**
```
http://localhost:5173
```

Done! 🎉
