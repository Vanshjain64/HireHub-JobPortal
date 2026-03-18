const mongoose = require('mongoose');

const applicationSchema = new mongoose.Schema({
    job: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Job', // Links to the Job ID
        required: true
    },
    applicant: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User', // Links to the User ID (Candidate)
        required: true
    },
    // ADD THIS FIELD:
    resume: {
        type: String, // Stores the Cloudinary URL
        required: [true, "A resume is required to apply"] 
    },
    status: {
        type: String,
        enum: ['pending', 'accepted', 'rejected'],
        default: 'pending'
    },
    atsScore: { type: Number, default: 0 },
    atsAnalysis: { type: String, default: "" }
}, { timestamps: true });

module.exports = mongoose.model('Application', applicationSchema);