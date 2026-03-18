const Application = require('../models/Application');
const Job = require('../models/Job'); // Make sure to import Job model
const sendEmail = require('../utils/sendEmail');
const calculateATSScore = require('../utils/atsScorer');

// 1. APPLY FOR A JOB
exports.applyToJob = async (req, res) => {
  try {
      const { jobId } = req.body;

      // 1. Security: Only candidates can apply
      if (req.user.role !== 'candidate') {
          return res.status(403).json({ message: "Only candidates can apply for jobs" });
      }

      // 2. File Check: Ensure a resume was uploaded to Cloudinary
      // When using multer-storage-cloudinary, the URL is in req.file.path
      if (!req.file || !req.file.path) {
          return res.status(400).json({ message: "Resume upload is required to apply" });
      }

      // 3. Check if already applied
      const existingApplication = await Application.findOne({ 
          job: jobId, 
          applicant: req.user.id 
      });

      if (existingApplication) {
          return res.status(400).json({ message: "You have already applied for this job" });
      }

      // 4. Create application with the Cloudinary URL
      const application = await Application.create({
          job: jobId,
          applicant: req.user.id,
          resume: req.file.path, // This stores the 'https://res.cloudinary.com/...' link
          status: 'pending'
      });

      res.status(201).json({ 
          message: "Applied successfully with resume! 🚀", 
          application 
      });
  } catch (error) {
      console.error("Application Error:", error);
      res.status(500).json({ message: "Application failed", error: error.message });
  }
};

// 2. GET ALL APPLICATIONS (For the Recruiter to see who applied)
exports.getJobApplications = async (req, res) => {
    try {
        // Find applications and "populate" (fill in) the candidate's name and email
        const applications = await Application.find({ job: req.params.jobId })
            .populate('applicant', 'name email');
            
        res.status(200).json(applications);
    } catch (error) {
        res.status(500).json({ message: "Error fetching applications" });
    }
};

exports.getUserApplications = async (req, res) => {
    try {
      // req.user.id comes from your 'protect' middleware
      const applications = await Application.find({ applicant: req.user.id })
        .populate('job') // This links the job details (title, company) to the application
        .sort({ createdAt: -1 });
  
      res.status(200).json(applications);
    } catch (error) {
      res.status(500).json({ message: "Server Error", error: error.message });
    }
  };

  
  exports.getRecruiterApplications = async (req, res) => {
    try {
      // 1. Find all jobs created by THIS logged-in recruiter
      const myJobs = await Job.find({ postedBy: req.user.id });
      
      // 2. Extract just the IDs
      const jobIds = myJobs.map(job => job._id);
  
      // 3. Find applications for those jobs
      const applications = await Application.find({ job: { $in: jobIds } })
        .populate('job', 'title company') // Populates job title and company
        .populate('applicant', 'name email') // Populates candidate name and email
        .sort({ createdAt: -1 });
  
      // Note: We don't need to populate 'resume' because it's already a 
      // direct field on the Application model!
  
      res.status(200).json(applications);
    } catch (error) {
      console.error("Dashboard Fetch Error:", error);
      res.status(500).json({ message: "Failed to fetch dashboard data" });
    }
};

exports.updateStatus = async (req, res) => {
  try {
    const { status } = req.body;
    const { id } = req.params;

    // 1. Validate status
    if (!['accepted', 'rejected', 'pending'].includes(status)) {
      return res.status(400).json({ message: "Invalid status value" });
    }

    // 2. Update and POPULATE (Crucial for getting the email and job title)
    const updatedApp = await Application.findByIdAndUpdate(
      id,
      { status },
      { new: true } 
    )
    .populate('applicant', 'name email') // Gets candidate name and email
    .populate('job', 'title company');   // Gets job title for the subject line

    if (!updatedApp) {
      return res.status(404).json({ message: "Application not found" });
    }

    // 3. Prepare and Send Email
    // We check if it's 'accepted' or 'rejected' so we don't spam them for 'pending'
    if (status !== 'pending') {
      const subject = `Update on your application for ${updatedApp.job.title}`;
      
      const message = `
Hi ${updatedApp.applicant.name},

We have an update regarding your application for the ${updatedApp.job.title} role at ${updatedApp.job.company}.

Your current status is: ${status.toUpperCase()}

${status === 'accepted' 
? "Congratulations! You are Shortlisted The team will reach out to you shortly for the next steps and further communication regarding interview Dates will be done on email." 
: "Thank you for the time you invested in your application. Unfortunately, we will not be moving forward at this time."}

Best regards,
The HireHub Team`;

      // Send the email (Asynchronous)
      sendEmail(updatedApp.applicant.email, subject, message);
    }

    res.status(200).json({ 
      message: `Status updated to ${status} and email notification triggered.`, 
      updatedApp 
    });

  } catch (error) {
    console.error("Update Error:", error);
    res.status(500).json({ message: "Internal Server Error" });
  }
};

exports.getATSAnalysis = async (req, res) => {
  try {
    const { id } = req.params;
    const app = await Application.findById(id).populate('job');
    
    if (!app || !app.job) {
      return res.status(404).json({ message: "Application or Job data missing" });
    }

    const analysis = await calculateATSScore(app.resume, app.job.description);

    app.atsScore = analysis.score;
    await app.save();

    res.status(200).json(analysis);
  } catch (error) {
    console.error("Controller Error:", error.message);
    res.status(500).json({ message: error.message || "Internal Server Error" });
  }
};