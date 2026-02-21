# API Examples

This document provides example requests for testing the Virtual Event Management API.

## Base URL
```
http://localhost:3000
```

## 1. User Registration

### Register as Attendee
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

### Register as Organizer
```bash
curl -X POST http://localhost:3000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "email": "organizer@example.com",
    "password": "password123",
    "name": "Jane Smith",
    "role": "organizer"
  }'
```

Response:
```json
{
  "message": "User registered successfully",
  "user": {
    "id": 1,
    "email": "attendee@example.com",
    "name": "John Doe",
    "role": "attendee"
  },
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

## 2. User Login

```bash
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "organizer@example.com",
    "password": "password123"
  }'
```

Response:
```json
{
  "message": "Login successful",
  "user": {
    "id": 2,
    "email": "organizer@example.com",
    "name": "Jane Smith",
    "role": "organizer"
  },
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

## 3. Create Event (Organizer Only)

```bash
curl -X POST http://localhost:3000/api/events \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_ORGANIZER_TOKEN" \
  -d '{
    "title": "Tech Conference 2026",
    "description": "Annual technology conference featuring latest innovations",
    "date": "2026-06-15",
    "time": "09:00",
    "location": "Virtual",
    "maxParticipants": 100
  }'
```

Response:
```json
{
  "message": "Event created successfully",
  "event": {
    "id": 1,
    "title": "Tech Conference 2026",
    "description": "Annual technology conference featuring latest innovations",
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

## 4. Get All Events

```bash
curl -X GET http://localhost:3000/api/events \
  -H "Authorization: Bearer YOUR_TOKEN"
```

Response:
```json
{
  "events": [
    {
      "id": 1,
      "title": "Tech Conference 2026",
      "description": "Annual technology conference featuring latest innovations",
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

## 5. Get Event by ID

```bash
curl -X GET http://localhost:3000/api/events/1 \
  -H "Authorization: Bearer YOUR_TOKEN"
```

## 6. Update Event (Organizer Only, Own Events)

```bash
curl -X PUT http://localhost:3000/api/events/1 \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_ORGANIZER_TOKEN" \
  -d '{
    "title": "Tech Conference 2026 - Updated",
    "maxParticipants": 150
  }'
```

Response:
```json
{
  "message": "Event updated successfully",
  "event": {
    "id": 1,
    "title": "Tech Conference 2026 - Updated",
    "description": "Annual technology conference featuring latest innovations",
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

## 7. Register for Event

```bash
curl -X POST http://localhost:3000/api/events/1/register \
  -H "Authorization: Bearer YOUR_ATTENDEE_TOKEN"
```

Response:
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

Note: An email confirmation will be sent to the registered user.

## 8. Get My Registrations

```bash
curl -X GET http://localhost:3000/api/events/my-registrations \
  -H "Authorization: Bearer YOUR_TOKEN"
```

Response:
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
        "description": "Annual technology conference featuring latest innovations",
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

## 9. Delete Event (Organizer Only, Own Events)

```bash
curl -X DELETE http://localhost:3000/api/events/1 \
  -H "Authorization: Bearer YOUR_ORGANIZER_TOKEN"
```

Response:
```json
{
  "message": "Event deleted successfully"
}
```

## Error Responses

### 401 Unauthorized
```json
{
  "error": "Authentication required"
}
```

### 403 Forbidden
```json
{
  "error": "Access denied. Organizer role required"
}
```

### 404 Not Found
```json
{
  "error": "Event not found"
}
```

### 400 Bad Request
```json
{
  "error": "Already registered for this event"
}
```

## Testing with Postman

1. Import the API endpoints into Postman
2. Create an environment variable `token` to store your JWT
3. Set the Authorization header to `Bearer {{token}}`
4. Test the complete flow:
   - Register users (organizer and attendee)
   - Login and save tokens
   - Create events as organizer
   - Register for events as attendee
   - View registrations
