const express = require('express');
const router = express.Router();
const announcementController = require('../controllers/announcementController');
const requireAuth = require('../middleware/requireAuth');

// get all announcements
router.get('/', requireAuth, announcementController.getAnnouncements)

// get a single announcement
router.get('/:announcementId', requireAuth, announcementController.getAnnouncement)

// create a new announcement
router.post('/', requireAuth, announcementController.createAnnouncement)

// delete an announcement
router.delete('/:announcementId', requireAuth, announcementController.deleteAnnouncement)

module.exports = router