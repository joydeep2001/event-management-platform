const request = require('supertest');
const app = require('../src/app');
const { resetDatabase } = require('../src/config/database');

describe('Event Management Tests', () => {
  let organizerToken;
  let attendeeToken;
  let eventId;

  beforeEach(async () => {
    resetDatabase();

    // Register organizer
    const organizerRes = await request(app)
      .post('/api/auth/register')
      .send({
        email: 'organizer@example.com',
        password: 'password123',
        name: 'Organizer User',
        role: 'organizer'
      });
    organizerToken = organizerRes.body.token;

    // Register attendee
    const attendeeRes = await request(app)
      .post('/api/auth/register')
      .send({
        email: 'attendee@example.com',
        password: 'password123',
        name: 'Attendee User',
        role: 'attendee'
      });
    attendeeToken = attendeeRes.body.token;
  });

  describe('POST /api/events', () => {
    it('should create event as organizer', async () => {
      const res = await request(app)
        .post('/api/events')
        .set('Authorization', `Bearer ${organizerToken}`)
        .send({
          title: 'Tech Conference',
          description: 'Annual tech conference',
          date: '2026-03-15',
          time: '10:00',
          location: 'Virtual',
          maxParticipants: 100
        });

      expect(res.status).toBe(201);
      expect(res.body.event.title).toBe('Tech Conference');
      eventId = res.body.event.id;
    });

    it('should not create event as attendee', async () => {
      const res = await request(app)
        .post('/api/events')
        .set('Authorization', `Bearer ${attendeeToken}`)
        .send({
          title: 'Tech Conference',
          date: '2026-03-15',
          time: '10:00'
        });

      expect(res.status).toBe(403);
    });

    it('should require authentication', async () => {
      const res = await request(app)
        .post('/api/events')
        .send({
          title: 'Tech Conference',
          date: '2026-03-15',
          time: '10:00'
        });

      expect(res.status).toBe(401);
    });
  });

  describe('GET /api/events', () => {
    beforeEach(async () => {
      await request(app)
        .post('/api/events')
        .set('Authorization', `Bearer ${organizerToken}`)
        .send({
          title: 'Event 1',
          date: '2026-03-15',
          time: '10:00'
        });
    });

    it('should get all events', async () => {
      const res = await request(app)
        .get('/api/events')
        .set('Authorization', `Bearer ${attendeeToken}`);

      expect(res.status).toBe(200);
      expect(res.body.events).toHaveLength(1);
      expect(res.body.events[0].title).toBe('Event 1');
    });
  });

  describe('PUT /api/events/:id', () => {
    beforeEach(async () => {
      const res = await request(app)
        .post('/api/events')
        .set('Authorization', `Bearer ${organizerToken}`)
        .send({
          title: 'Original Event',
          date: '2026-03-15',
          time: '10:00'
        });
      eventId = res.body.event.id;
    });

    it('should update event as organizer', async () => {
      const res = await request(app)
        .put(`/api/events/${eventId}`)
        .set('Authorization', `Bearer ${organizerToken}`)
        .send({
          title: 'Updated Event'
        });

      expect(res.status).toBe(200);
      expect(res.body.event.title).toBe('Updated Event');
    });

    it('should not update event as different user', async () => {
      const res = await request(app)
        .put(`/api/events/${eventId}`)
        .set('Authorization', `Bearer ${attendeeToken}`)
        .send({
          title: 'Updated Event'
        });

      expect(res.status).toBe(403);
    });
  });

  describe('DELETE /api/events/:id', () => {
    beforeEach(async () => {
      const res = await request(app)
        .post('/api/events')
        .set('Authorization', `Bearer ${organizerToken}`)
        .send({
          title: 'Event to Delete',
          date: '2026-03-15',
          time: '10:00'
        });
      eventId = res.body.event.id;
    });

    it('should delete event as organizer', async () => {
      const res = await request(app)
        .delete(`/api/events/${eventId}`)
        .set('Authorization', `Bearer ${organizerToken}`);

      expect(res.status).toBe(200);
      expect(res.body.message).toBe('Event deleted successfully');
    });
  });

  describe('POST /api/events/:id/register', () => {
    beforeEach(async () => {
      const res = await request(app)
        .post('/api/events')
        .set('Authorization', `Bearer ${organizerToken}`)
        .send({
          title: 'Registration Event',
          date: '2026-03-15',
          time: '10:00',
          maxParticipants: 2
        });
      eventId = res.body.event.id;
    });

    it('should register for event', async () => {
      const res = await request(app)
        .post(`/api/events/${eventId}/register`)
        .set('Authorization', `Bearer ${attendeeToken}`);

      expect(res.status).toBe(201);
      expect(res.body.message).toBe('Successfully registered for event');
    });

    it('should not register twice', async () => {
      await request(app)
        .post(`/api/events/${eventId}/register`)
        .set('Authorization', `Bearer ${attendeeToken}`);

      const res = await request(app)
        .post(`/api/events/${eventId}/register`)
        .set('Authorization', `Bearer ${attendeeToken}`);

      expect(res.status).toBe(400);
      expect(res.body.error).toBe('Already registered for this event');
    });
  });

  describe('GET /api/events/my-registrations', () => {
    beforeEach(async () => {
      const res = await request(app)
        .post('/api/events')
        .set('Authorization', `Bearer ${organizerToken}`)
        .send({
          title: 'My Event',
          date: '2026-03-15',
          time: '10:00'
        });
      eventId = res.body.event.id;

      await request(app)
        .post(`/api/events/${eventId}/register`)
        .set('Authorization', `Bearer ${attendeeToken}`);
    });

    it('should get user registrations', async () => {
      const res = await request(app)
        .get('/api/events/my-registrations')
        .set('Authorization', `Bearer ${attendeeToken}`);

      expect(res.status).toBe(200);
      expect(res.body.registrations).toHaveLength(1);
      expect(res.body.registrations[0].event.title).toBe('My Event');
    });
  });
});
