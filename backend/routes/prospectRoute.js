const express = require('express');
const router = express.Router();
const prospectController = require('../controllers/prospectController');
const verifyRole = require('../middleware/verifyRole');
const requireAuth = require('../middleware/requireAuth');

// get prospects
router.get('/', requireAuth, verifyRole, prospectController.getProspects)

// add a prospect
router.post('/', prospectController.addProspect)

// upload national ID document
router.post('/upload-national-id', prospectController.uploadNationalId);

// upload admission fees document
router.post('/upload-admission-fees', prospectController.uploadAdmissionFees);

// Get national ID file
router.get("/file/:prospectApplicationId", requireAuth, verifyRole, prospectController.getNationalIdFile);

// get a prospect by id
router.get('/:id', requireAuth, verifyRole, prospectController.getProspect)

// update prospect status
router.patch('/:id', requireAuth, verifyRole, prospectController.updateProspectStatus)

module.exports = router