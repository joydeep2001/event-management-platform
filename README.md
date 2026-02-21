# Virtual Event Management Platform - Backend API

A comprehensive backend system for managing virtual events with user authentication, event scheduling, and participant management.

## Features

- **User Authentication**: Secure registration and login using bcrypt and JWT
- **Role-Based Access Control**: Organizers and attendees with different permissions
- **Event Management**: Full CRUD operations for events (organizers only)
- **Participant Management**: Event registration and tracking
- **Email Notifications**: Automated emails on successful event registration
- **In-Memory Storage**: Fast data access using in-memory data structures
- **Express Error Handling**: Centralized error middleware (no try-catch blocks)

## Tech Stack

- Node.js & Express.js
- JWT for authentication
- bcrypt for password hashing
- Nodemailer for email notifications
- Jest & Supertest for testing
- Express error handling middleware

## Quick Start

### Installation

```bash
# Clone the repository
git clone <your-repository-url>
cd virtual-event-management

# Install dependencies
npm install

# Configure environment
cp .env.example .env
# Edit .env with your settings

# Run tests
npm run test

# Start server
npm start
```

### Environment Variables

Create a `.env` file:

```env
PORT=3000
JWT_SECRET=your_jwt_secret_key_here_change_in_production
JWT_EXPIRES_IN=24h
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USER=your_email@gmail.com
EMAIL_PASS=your_email_password
```

## API Documentation

Base URL: `http://localhost:3000`

### Authentication Endpoints

#### 1. Register User

**POST** `/api/auth/register`

Register a new user (organizer or attendee).

**Request Body:**
```json
{
  "email": "user@example.com",
  "password": "password123",
  "name": "John Doe",
  "role": "attendee"
}
```

**Roles:** `attendee` (default) or `organizer`

**Response (201):**
```json
{
  "message": "User registered successfully",
  "user": {
    "id": 1,
    "email": "user@example.com",
    "name": "John Doe",
    "role": "attendee"
  },
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

**cURL Example:**
```bash
curl -X POST http://localhost:3000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "email": "attendee@example.com",
    "password": "password123",
    "name": "John Doe",
    "role": "attendee"
  }'
```

#### 2. Login

**POST** `/api/auth/login`

Authenticate and receive JWT token.

**Request Body:**
```json
{
  "email": "user@example.com",
  "password": "password123"
}
```

**Response (200):**
```json
{
  "message": "Login successful",
  "user": {
    "id": 1,
    "email": "user@example.com",
    "name": "John Doe",
    "role": "attendee"
  },
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

**cURL Example:**
```bash
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "user@example.com",
    "password": "password123"
  }'
```

---

### Event Management Endpoints

**Note:** All event endpoints require authentication. Include JWT token in header:
```
Authorization: Bearer YOUR_TOKEN_HERE
```

#### 3. Create Event (Organizers Only)

**POST** `/api/events`

Create a new event. Only users with `organizer` role can create events.

**Request Body:**
```json
{
  "title": "Tech Conference 2026",
  "description": "Annual technology conference",
  "date": "2026-06-15",
  "time": "09:00",
  "location": "Virtual",
  "maxParticipants": 100
}
```

**Required Fields:** `title`, `date`, `time`

**Response (201):**
```json
{
  "message": "Event created successfully",
  "event": {
    "id": 1,
    "title": "Tech Conference 2026",
    "description": "Annual technology conference",
    "date": "2026-06-15",
    "time": "09:00",
    "location": "Virtual",
    "maxParticipants": 100,
    "organizerId": 2,
    "participants": [],
    "createdAt": "2026-02-21T10:30:00.000Z"
  }
}
```

**cURL Example:**
```bash
curl -X POST http://localhost:3000/api/events \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_ORGANIZER_TOKEN" \
  -d '{
    "title": "Tech Conference 2026",
    "description": "Annual technology conference",
    "date": "2026-06-15",
    "time": "09:00",
    "location": "Virtual",
    "maxParticipants": 100
  }'
```

#### 4. Get All Events

**GET** `/api/events`

Retrieve all events. Available to all authenticated users.

**Response (200):**
```json
{
  "events": [
    {
      "id": 1,
      "title": "Tech Conference 2026",
      "description": "Annual technology conference",
      "date": "2026-06-15",
      "time": "09:00",
      "location": "Virtual",
      "maxParticipants": 100,
      "organizerId": 2,
      "participants": [],
      "createdAt": "2026-02-21T10:30:00.000Z",
      "participantCount": 0
    }
  ]
}
```

**cURL Example:**
```bash
curl -X GET http://localhost:3000/api/events \
  -H "Authorization: Bearer YOUR_TOKEN"
```

#### 5. Get Event by ID

**GET** `/api/events/:id`

Retrieve a specific event by ID.

**Response (200):**
```json
{
  "event": {
    "id": 1,
    "title": "Tech Conference 2026",
    "description": "Annual technology conference",
    "date": "2026-06-15",
    "time": "09:00",
    "location": "Virtual",
    "maxParticipants": 100,
    "organizerId": 2,
    "participants": [],
    "createdAt": "2026-02-21T10:30:00.000Z"
  }
}
```

**cURL Example:**
```bash
curl -X GET http://localhost:3000/api/events/1 \
  -H "Authorization: Bearer YOUR_TOKEN"
```

#### 6. Update Event (Organizers Only)

**PUT** `/api/events/:id`

Update an event. Only the organizer who created the event can update it.

**Request Body (partial update):**
```json
{
  "title": "Tech Conference 2026 - Updated",
  "maxParticipants": 150
}
```

**Response (200):**
```json
{
  "message": "Event updated successfully",
  "event": {
    "id": 1,
    "title": "Tech Conference 2026 - Updated",
    "description": "Annual technology conference",
    "date": "2026-06-15",
    "time": "09:00",
    "location": "Virtual",
    "maxParticipants": 150,
    "organizerId": 2,
    "participants": [],
    "createdAt": "2026-02-21T10:30:00.000Z"
  }
}
```

**cURL Example:**
```bash
curl -X PUT http://localhost:3000/api/events/1 \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_ORGANIZER_TOKEN" \
  -d '{
    "title": "Tech Conference 2026 - Updated",
    "maxParticipants": 150
  }'
```

#### 7. Delete Event (Organizers Only)

**DELETE** `/api/events/:id`

Delete an event. Only the organizer who created the event can delete it.

**Response (200):**
```json
{
  "message": "Event deleted successfully"
}
```

**cURL Example:**
```bash
curl -X DELETE http://localhost:3000/api/events/1 \
  -H "Authorization: Bearer YOUR_ORGANIZER_TOKEN"
```

#### 8. Register for Event

**POST** `/api/events/:id/register`

Register the authenticated user for an event. Sends email confirmation.

**Response (201):**
```json
{
  "message": "Successfully registered for event",
  "registration": {
    "id": 1,
    "eventId": 1,
    "userId": 1,
    "registeredAt": "2026-02-21T10:35:00.000Z"
  }
}
```

**Note:** An email confirmation is automatically sent to the user.

**cURL Example:**
```bash
curl -X POST http://localhost:3000/api/events/1/register \
  -H "Authorization: Bearer YOUR_ATTENDEE_TOKEN"
```

#### 9. Get My Registrations

**GET** `/api/events/my-registrations`

Retrieve all events the authenticated user has registered for.

**Response (200):**
```json
{
  "registrations": [
    {
      "id": 1,
      "eventId": 1,
      "userId": 1,
      "registeredAt": "2026-02-21T10:35:00.000Z",
      "event": {
        "id": 1,
        "title": "Tech Conference 2026",
        "description": "Annual technology conference",
        "date": "2026-06-15",
        "time": "09:00",
        "location": "Virtual",
        "maxParticipants": 100,
        "organizerId": 2,
        "participants": [1],
        "createdAt": "2026-02-21T10:30:00.000Z"
      }
    }
  ]
}
```

**cURL Example:**
```bash
curl -X GET http://localhost:3000/api/events/my-registrations \
  -H "Authorization: Bearer YOUR_TOKEN"
```

---

## Error Responses

### 400 Bad Request
```json
{
  "error": "Email, password, and name are required"
}
```
```json
{
  "error": "Already registered for this event"
}
```
```json
{
  "error": "Event is full"
}
```

### 401 Unauthorized
```json
{
  "error": "Authentication required"
}
```
```json
{
  "error": "Invalid credentials"
}
```
```json
{
  "error": "Invalid token"
}
```

### 403 Forbidden
```json
{
  "error": "Access denied. Organizer role required"
}
```
```json
{
  "error": "Not authorized to update this event"
}
```

### 404 Not Found
```json
{
  "error": "Event not found"
}
```

---

## Data Models

### User
```javascript
{
  id: number,
  email: string,
  password: string,        // bcrypt hashed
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
  date: string,            // YYYY-MM-DD
  time: string,            // HH:MM
  location: string,
  maxParticipants: number | null,
  organizerId: number,
  participants: number[],  // Array of user IDs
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

---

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
│   │   ├── auth.js              # JWT authentication
│   │   └── errorHandler.js      # Centralized error handling
│   ├── routes/
│   │   ├── authRoutes.js        # Auth endpoints
│   │   └── eventRoutes.js       # Event endpoints
│   ├── utils/
│   │   ├── email.js             # Email notifications
│   │   └── asyncHandler.js      # Async route wrapper
│   ├── app.js                   # Express configuration
│   └── server.js                # Server entry point
├── tests/
│   ├── auth.test.js             # Authentication tests
│   ├── events.test.js           # Event management tests
│   └── setup.js                 # Test configuration
├── .env                         # Environment variables
├── .env.example                 # Environment template
├── .gitignore                   # Git ignore rules
├── jest.config.js               # Jest configuration
├── package.json                 # Dependencies
└── README.md                    # Documentation
```

---

## Testing

Run the test suite:

```bash
npm run test
```

**Test Coverage:**
- 16 test cases covering all functionality
- Authentication tests (registration, login, validation)
- Event management tests (CRUD operations)
- Authorization tests (role-based access)
- Registration tests (event signup, duplicate prevention)

**Test Results:**
```
Test Suites: 2 passed, 2 total
Tests:       16 passed, 16 total
Coverage:    >80% overall
```

---

## Security Features

1. **Password Security**
   - bcrypt hashing with 10 salt rounds
   - Passwords never stored in plain text

2. **Authentication**
   - JWT-based stateless authentication
   - Configurable token expiration (default 24h)
   - Secure token verification

3. **Authorization**
   - Role-based access control (RBAC)
   - Protected routes requiring authentication
   - Owner-based permissions for event modifications

4. **Error Handling**
   - Centralized Express error middleware
   - No try-catch blocks in controllers
   - Proper error status codes
   - No sensitive data exposure

---

## Email Notifications

When a user successfully registers for an event, they receive an automated email with:
- Event title
- Event date and time
- Registration confirmation message

**Configuration:**
- Uses Nodemailer with SMTP
- Configure in `.env` file
- In test mode, emails are logged to console

---

## Development

### Running in Development Mode

```bash
npm run dev
```

Uses nodemon for auto-reload on file changes.

### Running in Production

```bash
npm start
```

### Health Check

```bash
curl http://localhost:3000/health
```

Response:
```json
{
  "status": "OK",
  "message": "Server is running"
}
```

---

## Testing with Postman

1. Import endpoints into Postman
2. Create environment variable `token` for JWT
3. Set Authorization header: `Bearer {{token}}`
4. Test flow:
   - Register organizer and attendee
   - Login and save tokens
   - Create events as organizer
   - Register for events as attendee
   - View registrations

---

## Notes

- **In-Memory Storage**: Data resets on server restart. For production, implement persistent database (MongoDB, PostgreSQL, etc.)
- **Email Configuration**: Requires valid SMTP credentials. For Gmail, use app-specific password
- **JWT Secret**: Use strong, random string in production
- **Port Configuration**: Default 3000, configurable via `.env`

---

## License

ISC

---

## Support

For issues or questions, create an issue in the repository.
