const jwt = require('jsonwebtoken');
const User = require('../models/User'); // Import our blueprint
const bcrypt = require('bcryptjs');     // Import security tool

// This function runs when someone tries to Sign Up
exports.registerUser = async (req, res) => {
    try {
        const { name, email, password, role } = req.body;

        // 1. Check if the user already exists
        const userExists = await User.findOne({ email });
        if (userExists) {
            return res.status(400).json({ message: "User already exists with this email" });
        }

        // 2. Hash the password (Security Step)
        const salt = await bcrypt.genSalt(10); // Create a 'salt'
        const hashedPassword = await bcrypt.hash(password, salt); // Scramble it!

        // 3. Save the user to the database
        const user = await User.create({
            name,
            email,
            password: hashedPassword, // Save the scrambled version, not the real one
            role
        });

        res.status(201).json({
            message: "User registered successfully!",
            user: { id: user._id, name: user.name, email: user.email, role: user.role }
        });

    } catch (error) {
        res.status(500).json({ message: "Server error during registration", error });
    }
};

exports.loginUser = async (req, res) => {
  try {
      const { email, password } = req.body;

      // 1. Find the user by email
      const user = await User.findOne({ email });
      if (!user) {
          return res.status(400).json({ message: "Invalid email or password" });
      }

      // 2. Compare the password they typed with the scrambled one in the DB
      const isMatch = await bcrypt.compare(password, user.password);
      if (!isMatch) {
          return res.status(400).json({ message: "Invalid email or password" });
      }

      // 3. Create the Token (The digital ID card)
      const token = jwt.sign(
          { id: user._id, role: user.role }, 
          process.env.JWT_SECRET, 
          { expiresIn: '1d' }
      );

      res.json({
          message: "Login successful!",
          token,
          user: { id: user._id, name: user.name, role: user.role }
      });

  } catch (error) {
      res.status(500).json({ message: "Server error during login" });
  }
};

exports.updateProfile = async (req, res) => {
    try {
      const { bio, skills } = req.body;
      const updateData = { 
          bio, 
          skills: skills ? skills.split(',').map(s => s.trim()) : [] 
      };
  
     
  
      const user = await User.findByIdAndUpdate(
        req.user.id, 
        { $set: updateData }, 
        { new: true }
      ).select('-password');
  
      res.status(200).json(user);
    } catch (error) {
      res.status(500).json({ message: "Profile update failed" });
    }
  };