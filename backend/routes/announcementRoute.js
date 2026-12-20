const express = require('express');
const router = express.Router();
const announcementController = require('../controllers/announcementController');
const requireAuth = require('../middleware/requireAuth');
const verifyRole = require('../middleware/verifyRole');

// get all announcements
router.get('/', requireAuth, announcementController.getAnnouncements)

// get a single announcement
router.get('/:announcementId', requireAuth, announcementController.getAnnouncement)

// create a new announcement (admin only)
router.post('/', requireAuth, verifyRole, announcementController.createAnnouncement)

// delete an announcement (admin only)
router.delete('/:announcementId', requireAuth, verifyRole, announcementController.deleteAnnouncement)

module.exports = router