import express from 'express';
import { createEvent, getEvents, getEvent, updateEvent, deleteEvent, getEventAnalytics, getMyEvents } from '../controllers/eventController.js';
import { protect, organizer } from '../middleware/authMiddleware.js';
import { upload } from '../services/fileUploadService.js';

const router = express.Router();

router.get('/', getEvents);
router.get('/my-events', protect, organizer, getMyEvents);
router.get('/:id', getEvent);
router.post('/', protect, organizer, upload.single('image'), createEvent);
router.put('/:id', protect, organizer, upload.single('image'), updateEvent);
router.delete('/:id', protect, organizer, deleteEvent);
router.get('/:id/analytics', protect, organizer, getEventAnalytics);

export default router;
