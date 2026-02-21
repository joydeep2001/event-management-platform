# Quick Start Guide

Get the Virtual Event Management Platform up and running in 5 minutes.

## Prerequisites

- Node.js (v14 or higher)
- npm (v6 or higher)

## Installation Steps

1. **Clone and Install**
```bash
git clone <your-repository-url>
cd virtual-event-management
npm install
```

2. **Configure Environment**
```bash
cp .env.example .env
```

The default `.env` file is already configured for development. For production, update:
- `JWT_SECRET` - Use a strong random string
- Email settings if you want to send real emails

3. **Run Tests**
```bash
npm run test
```

All 16 tests should pass with good coverage.

4. **Start the Server**
```bash
npm start
```

Or for development with auto-reload:
```bash
npm run dev
```

Server will start at `http://localhost:3000`

## Quick Test Flow

### 1. Register an Organizer
```bash
curl -X POST http://localhost:3000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "email": "organizer@test.com",
    "password": "pass123",
    "name": "Event Organizer",
    "role": "organizer"
  }'
```

Save the returned `token`.

### 2. Create an Event
```bash
curl -X POST http://localhost:3000/api/events \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN_HERE" \
  -d '{
    "title": "My First Event",
    "description": "Test event",
    "date": "2026-12-31",
    "time": "18:00",
    "maxParticipants": 50
  }'
```

### 3. Register an Attendee
```bash
curl -X POST http://localhost:3000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "email": "attendee@test.com",
    "password": "pass123",
    "name": "Event Attendee",
    "role": "attendee"
  }'
```

### 4. Register for the Event
```bash
curl -X POST http://localhost:3000/api/events/1/register \
  -H "Authorization: Bearer ATTENDEE_TOKEN_HERE"
```

### 5. View Your Registrations
```bash
curl -X GET http://localhost:3000/api/events/my-registrations \
  -H "Authorization: Bearer ATTENDEE_TOKEN_HERE"
```

## What's Next?

- Check `README.md` for complete API documentation
- See `API_EXAMPLES.md` for more detailed examples
- Run `npm run test` to see all test cases
- Explore the code in `src/` directory

## Project Structure

```
src/
├── config/         # Database configuration (in-memory)
├── controllers/    # Business logic (no try-catch)
├── middleware/     # Authentication & error handling
├── routes/         # API routes with asyncHandler
└── utils/          # Helper functions (email, asyncHandler)
```

## Common Issues

**Port already in use?**
Change the `PORT` in `.env` file.

**Tests failing?**
Make sure `.env` file exists with `JWT_SECRET` set.

**Email not sending?**
In test/development mode, emails are logged to console. Configure SMTP settings for production.

## Support

For issues or questions, check the README.md or create an issue in the repository.
