const express = require('express');
const router = express.Router();
const { createJob, getAllJobs } = require('../controllers/jobController');
const { protect } = require('../middleware/authMiddleware');

// Anyone can see the jobs
router.get('/all', getAllJobs);

// Only logged-in users (checked by 'protect') can post jobs
router.post('/post', protect, createJob);

module.exports = router;