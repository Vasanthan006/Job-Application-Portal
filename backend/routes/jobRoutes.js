const express = require('express');
const router = express.Router();
const jobController = require('../controllers/jobController');
const auth = require('../middleware/authMiddleware');

// Public routes
router.get('/', jobController.getJobs);

// Protected routes
router.get('/my', auth, jobController.getMyPostedJobs); // Must be before /:id
router.post('/', auth, jobController.createJob);
router.get('/:id', jobController.getJobById);
router.put('/:id', auth, jobController.updateJob);

module.exports = router;
