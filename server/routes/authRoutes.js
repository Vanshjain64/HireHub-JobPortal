const express = require('express');
const router = express.Router();
const { registerUser,loginUser } = require('../controllers/authController');
const { updateProfile } = require('../controllers/authController');
const { protect } = require('../middleware/authMiddleware');




// Define the "Register" path
router.post('/register', registerUser);
router.post('/login', loginUser);
router.put('/profile', protect,  updateProfile);

module.exports = router;