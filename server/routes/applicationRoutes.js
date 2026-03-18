const express = require('express');
const router = express.Router();
const { upload } = require('../config/cloudinary');

const { 
  applyToJob, 
  getJobApplications, 
  getUserApplications,
  updateStatus,getATSAnalysis // Add this new controller function
} = require('../controllers/applicationController');
const { protect } = require('../middleware/authMiddleware');
const { getRecruiterApplications } = require('../controllers/applicationController');

router.post('/apply', protect, upload.single('resume'), applyToJob);

// NEW: Get applications for the logged-in candidate
router.get('/candidate', protect, getUserApplications); 

router.get('/recruiter', protect, getRecruiterApplications);

// Recruiter route (keep this at the bottom)
router.get('/:jobId', protect, getJobApplications);

router.put('/status/:id', protect, updateStatus);

router.get('/ats/:id', protect, getATSAnalysis);





module.exports = router;