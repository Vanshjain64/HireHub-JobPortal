const Job = require('../models/Job');

// 1. POST A NEW JOB
exports.createJob = async (req, res) => {
    try {
        const { title, company, location, description, salary, requirements } = req.body;

        // Security Check: Only recruiters can post jobs
        if (req.user.role !== 'recruiter') {
            return res.status(403).json({ message: "Access denied. Only recruiters can post jobs." });
        }

        const newJob = new Job({
            title,
            company,
            location,
            description,
            salary,
            requirements,
            postedBy: req.user.id // This comes from our 'protect' middleware
        });

        await newJob.save();
        res.status(201).json({ message: "Job posted successfully!", job: newJob });
    } catch (error) {
        res.status(500).json({ message: "Error posting job", error });
    }
};

// 2. GET ALL JOBS
exports.getAllJobs = async (req, res) => {
    try {
        const { search, location } = req.query;
        let queryObject = {};

        // If search has a value, check title OR company OR description
        if (search && search.trim() !== "") {
            queryObject.$or = [
                { title: { $regex: search, $options: 'i' } },
                { company: { $regex: search, $options: 'i' } },
                { description: { $regex: search, $options: 'i' } }
            ];
        }

        // If location has a value
        if (location && location.trim() !== "") {
            queryObject.location = { $regex: location, $options: 'i' };
        }

        const jobs = await Job.find(queryObject).sort({ createdAt: -1 });
        res.status(200).json(jobs);
    } catch (error) {
        res.status(500).json({ message: "Error fetching jobs", error: error.message });
    }
};