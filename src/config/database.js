// In-memory data storage
const database = {
  users: [],
  events: [],
  registrations: []
};

// Helper to generate IDs
let userIdCounter = 1;
let eventIdCounter = 1;
let registrationIdCounter = 1;

const generateUserId = () => userIdCounter++;
const generateEventId = () => eventIdCounter++;
const generateRegistrationId = () => registrationIdCounter++;

const resetDatabase = () => {
  database.users = [];
  database.events = [];
  database.registrations = [];
  userIdCounter = 1;
  eventIdCounter = 1;
  registrationIdCounter = 1;
};

module.exports = {
  database,
  generateUserId,
  generateEventId,
  generateRegistrationId,
  resetDatabase
};
