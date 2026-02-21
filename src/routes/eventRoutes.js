const express = require('express');
const {
  createEvent,
  getAllEvents,
  getEventById,
  updateEvent,
  deleteEvent,
  registerForEvent,
  getUserRegistrations
} = require('../controllers/eventController');
const { authMiddleware, isOrganizer } = require('../middleware/auth');
const asyncHandler = require('../utils/asyncHandler');

const router = express.Router();

router.get('/', asyncHandler(authMiddleware), asyncHandler(getAllEvents));
router.get('/my-registrations', asyncHandler(authMiddleware), asyncHandler(getUserRegistrations));
router.get('/:id', asyncHandler(authMiddleware), asyncHandler(getEventById));
router.post('/', asyncHandler(authMiddleware), isOrganizer, asyncHandler(createEvent));
router.put('/:id', asyncHandler(authMiddleware), isOrganizer, asyncHandler(updateEvent));
router.delete('/:id', asyncHandler(authMiddleware), isOrganizer, asyncHandler(deleteEvent));
router.post('/:id/register', asyncHandler(authMiddleware), asyncHandler(registerForEvent));

module.exports = router;
