# Virtual Event Management Platform - Backend API

A comprehensive backend system for managing virtual events with user authentication, event scheduling, and participant management.

## Features

- **User Authentication**: Secure registration and login using bcrypt and JWT
- **Role-Based Access Control**: Organizers and attendees with different permissions
- **Event Management**: Full CRUD operations for events (organizers only)
- **Participant Management**: Event registration and tracking
- **Email Notifications**: Automated emails on successful event registration
- **In-Memory Storage**: Fast data access using in-memory data structures

## Tech Stack

- Node.js & Express.js
- JWT for authentication
- bcrypt for password hashing
- Nodemailer for email notifications
- Jest & Supertest for testing
- Express error handling middleware (no try-catch blocks)

## Installation

1. Clone the repository:
```bash
git clone https://github.com/joydeep2001/event-management-platform.git
cd virtual-event-management
```

2. Install dependencies:
```bash
npm install
```

3. Configure environment variables:
```bash
cp .env.example .env
```

Edit `.env` with your configuration:
```
PORT=3000
JWT_SECRET=your_jwt_secret_key_here
JWT_EXPIRES_IN=24h
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USER=your_email@gmail.com
EMAIL_PASS=your_email_password
```

## Running the Application

Development mode with auto-reload:
```bash
npm run dev
```

Production mode:
```bash
npm start
```

The server will start on `http://localhost:3000`

## Testing

Run all tests:
```bash
npm run test
```

This will execute the test suite and generate a coverage report.

## API Endpoints

### Authentication

#### Register User
```http
POST /api/auth/register
Content-Type: application/json

{
  "email": "user@example.com",
  "password": "password123",
  "name": "John Doe",
  "role": "attendee" // or "organizer"
}
```

#### Login
```http
POST /api/auth/login
Content-Type: application/json

{
  "email": "user@example.com",
  "password": "password123"
}
```

### Event Management

All event endpoints require authentication. Include the JWT token in the Authorization header:
```
Authorization: Bearer <your-jwt-token>
```

#### Create Event (Organizers only)
```http
POST /api/events
Authorization: Bearer <token>
Content-Type: application/json

{
  "title": "Tech Conference 2026",
  "description": "Annual technology conference",
  "date": "2026-03-15",
  "time": "10:00",
  "location": "Virtual",
  "maxParticipants": 100
}
```

#### Get All Events
```http
GET /api/events
Authorization: Bearer <token>
```

#### Get Event by ID
```http
GET /api/events/:id
Authorization: Bearer <token>
```

#### Update Event (Organizers only, own events)
```http
PUT /api/events/:id
Authorization: Bearer <token>
Content-Type: application/json

{
  "title": "Updated Event Title",
  "description": "Updated description"
}
```

#### Delete Event (Organizers only, own events)
```http
DELETE /api/events/:id
Authorization: Bearer <token>
```

#### Register for Event
```http
POST /api/events/:id/register
Authorization: Bearer <token>
```

#### Get My Registrations
```http
GET /api/events/my-registrations
Authorization: Bearer <token>
```

## Project Structure

```
virtual-event-management/
├── src/
│   ├── config/
│   │   └── database.js          # In-memory data storage
│   ├── controllers/
│   │   ├── authController.js    # Authentication logic
│   │   └── eventController.js   # Event management logic
│   ├── middleware/
│   │   ├── auth.js              # JWT authentication middleware
│   │   └── errorHandler.js      # Centralized error handling
│   ├── routes/
│   │   ├── authRoutes.js        # Authentication routes
│   │   └── eventRoutes.js       # Event routes
│   ├── utils/
│   │   ├── email.js             # Email notification service
│   │   └── asyncHandler.js      # Async route wrapper
│   ├── app.js                   # Express app configuration
│   └── server.js                # Server entry point
├── tests/
│   ├── auth.test.js             # Authentication tests
│   └── events.test.js           # Event management tests
├── .env                         # Environment variables
├── .env.example                 # Environment variables template
├── .gitignore                   # Git ignore rules
├── jest.config.js               # Jest configuration
├── package.json                 # Project dependencies
└── README.md                    # Project documentation
```

## Data Models

### User
```javascript
{
  id: number,
  email: string,
  password: string (hashed),
  name: string,
  role: "organizer" | "attendee",
  createdAt: Date
}
```

### Event
```javascript
{
  id: number,
  title: string,
  description: string,
  date: string,
  time: string,
  location: string,
  maxParticipants: number | null,
  organizerId: number,
  participants: number[],
  createdAt: Date
}
```

### Registration
```javascript
{
  id: number,
  eventId: number,
  userId: number,
  registeredAt: Date
}
```

## Security Features

- Password hashing using bcrypt (10 salt rounds)
- JWT-based authentication with configurable expiration
- Role-based access control (RBAC)
- Protected routes requiring authentication
- Authorization checks for event modifications
- Centralized error handling with Express middleware
- No sensitive data exposure in error messages

## Email Notifications

When a user successfully registers for an event, they receive an automated email confirmation with:
- Event title
- Event date and time
- Registration confirmation message

Note: In test mode, emails are logged to console instead of being sent.

## Testing

The project includes comprehensive test coverage:
- Authentication tests (registration, login, validation)
- Event management tests (CRUD operations)
- Authorization tests (role-based access)
- Registration tests (event signup, duplicate prevention)

## Development Notes

- Data is stored in-memory and will reset when the server restarts
- For production use, consider implementing a persistent database (MongoDB, PostgreSQL, etc.)
- Email configuration requires valid SMTP credentials
- JWT secret should be a strong, random string in production

## License

ISC
