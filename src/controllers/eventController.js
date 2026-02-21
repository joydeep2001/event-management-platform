const { database, generateEventId, generateRegistrationId } = require('../config/database');
const { sendEventRegistrationEmail } = require('../utils/email');

const createEvent = async (req, res, next) => {
  const { title, description, date, time, location, maxParticipants } = req.body;

  if (!title || !date || !time) {
    return res.status(400).json({ error: 'Title, date, and time are required' });
  }

  const event = {
    id: generateEventId(),
    title,
    description: description || '',
    date,
    time,
    location: location || 'Virtual',
    maxParticipants: maxParticipants || null,
    organizerId: req.user.id,
    participants: [],
    createdAt: new Date()
  };

  database.events.push(event);

  res.status(201).json({
    message: 'Event created successfully',
    event
  });
};

const getAllEvents = async (req, res, next) => {
  const events = database.events.map(event => ({
    ...event,
    participantCount: event.participants.length
  }));

  res.json({ events });
};

const getEventById = async (req, res, next) => {
  const event = database.events.find(e => e.id === parseInt(req.params.id));

  if (!event) {
    return res.status(404).json({ error: 'Event not found' });
  }

  res.json({ event });
};

const updateEvent = async (req, res, next) => {
  const eventId = parseInt(req.params.id);
  const event = database.events.find(e => e.id === eventId);

  if (!event) {
    return res.status(404).json({ error: 'Event not found' });
  }

  if (event.organizerId !== req.user.id) {
    return res.status(403).json({ error: 'Not authorized to update this event' });
  }

  const { title, description, date, time, location, maxParticipants } = req.body;

  if (title) event.title = title;
  if (description !== undefined) event.description = description;
  if (date) event.date = date;
  if (time) event.time = time;
  if (location) event.location = location;
  if (maxParticipants !== undefined) event.maxParticipants = maxParticipants;

  res.json({
    message: 'Event updated successfully',
    event
  });
};

const deleteEvent = async (req, res, next) => {
  const eventId = parseInt(req.params.id);
  const eventIndex = database.events.findIndex(e => e.id === eventId);

  if (eventIndex === -1) {
    return res.status(404).json({ error: 'Event not found' });
  }

  const event = database.events[eventIndex];

  if (event.organizerId !== req.user.id) {
    return res.status(403).json({ error: 'Not authorized to delete this event' });
  }

  database.events.splice(eventIndex, 1);
  database.registrations = database.registrations.filter(r => r.eventId !== eventId);

  res.json({ message: 'Event deleted successfully' });
};

const registerForEvent = async (req, res, next) => {
  const eventId = parseInt(req.params.id);
  const userId = req.user.id;

  const event = database.events.find(e => e.id === eventId);

  if (!event) {
    return res.status(404).json({ error: 'Event not found' });
  }

  // Check if already registered
  const existingRegistration = database.registrations.find(
    r => r.eventId === eventId && r.userId === userId
  );

  if (existingRegistration) {
    return res.status(400).json({ error: 'Already registered for this event' });
  }

  // Check max participants
  if (event.maxParticipants && event.participants.length >= event.maxParticipants) {
    return res.status(400).json({ error: 'Event is full' });
  }

  const registration = {
    id: generateRegistrationId(),
    eventId,
    userId,
    registeredAt: new Date()
  };

  database.registrations.push(registration);
  event.participants.push(userId);

  // Send email notification
  const user = database.users.find(u => u.id === userId);
  if (user) {
    await sendEventRegistrationEmail(user.email, event.title, event.date);
  }

  res.status(201).json({
    message: 'Successfully registered for event',
    registration
  });
};

const getUserRegistrations = async (req, res, next) => {
  const userId = req.user.id;
  const userRegistrations = database.registrations.filter(r => r.userId === userId);

  const registrationsWithEvents = userRegistrations.map(reg => {
    const event = database.events.find(e => e.id === reg.eventId);
    return {
      ...reg,
      event
    };
  });

  res.json({ registrations: registrationsWithEvents });
};

module.exports = {
  createEvent,
  getAllEvents,
  getEventById,
  updateEvent,
  deleteEvent,
  registerForEvent,
  getUserRegistrations
};
