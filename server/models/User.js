const mongoose = require('mongoose');

// This is the "Blueprint" for every user on HireHub
const userSchema = new mongoose.Schema({
    name: {
        type: String,
        required: [true, "Please add a name"]
    },
    email: {
        type: String,
        required: [true, "Please add an email"],
        unique: true, // This prevents two people from using the same email
    },
    password: {
        type: String,
        required: [true, "Please add a password"],
        minlength: 6 // Security: password must be at least 6 characters
    },
    role: {
        type: String,
        enum: ['candidate', 'recruiter'], // The user MUST be one of these two
        default: 'candidate'
    },
    createdAt: {
        type: Date,
        default: Date.now
    }
});

// Export the model so we can use it in other files
module.exports = mongoose.model('User', userSchema);