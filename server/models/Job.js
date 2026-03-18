const mongoose = require('mongoose');

const jobSchema = new mongoose.Schema({
    title: { type: String, required: true },
    company: { type: String, required: true },
    location: { type: String, required: true },
    description: { type: String, required: true },
    salary: { type: String },
    requirements: { type: [String] }, // An array of strings (e.g., ["React", "Node"])
    postedBy: { 
        type: mongoose.Schema.Types.ObjectId, 
        ref: 'User', // This links the job to the Recruiter who created it
        required: true 
    }
}, { timestamps: true }); // Automatically adds "createdAt" and "updatedAt"

module.exports = mongoose.model('Job', jobSchema);