const express = require('express');
const router = express.Router();
const applicationController = require('../controllers/applicationController');
const authMiddleware = require('../middleware/authMiddleware');

router.post('/', authMiddleware, applicationController.applyForJob);
router.get('/my', authMiddleware, applicationController.getMyApplications);
router.get('/job/:jobId', authMiddleware, applicationController.getJobApplications);

router.put('/:id/status', authMiddleware, applicationController.updateApplicationStatus);
module.exports = router;
