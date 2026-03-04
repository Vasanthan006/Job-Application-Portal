const Application = require('../models/Application');
const Job = require('../models/Job');

// Apply for a job
exports.applyForJob = async (req, res) => {
    const { jobId, resume, fullName, email, phone, coverLetter, yearsOfExperience } = req.body;

    try {
        const job = await Job.findById(jobId);
        if (!job) {
            return res.status(404).json({ message: 'Job not found' });
        }

        // Check if already applied
        const existingApplication = await Application.findOne({
            jobId: jobId,
            userId: req.user.id
        });

        if (existingApplication) {
            return res.status(400).json({ message: 'Already applied for this job' });
        }

        const application = new Application({
            jobId,
            userId: req.user.id,
            resume: resume || 'resume_placeholder.pdf', // Placeholder for now
            fullName,
            email,
            phone,
            coverLetter,
            yearsOfExperience,
            status: 'applied'
        });

        await application.save();
        res.json(application);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
};

// Get my applications
exports.getMyApplications = async (req, res) => {
    try {
        const applications = await Application.find({ userId: req.user.id })
            .populate('jobId', 'title company location status type')
            .sort({ appliedDate: -1 });
        res.json(applications);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
};

// Get applications for a job (Employer only)
exports.getJobApplications = async (req, res) => {
    try {
        const job = await Job.findById(req.params.jobId);
        if (!job) {
            return res.status(404).json({ message: 'Job not found' });
        }

        if (job.postedBy.toString() !== req.user.id && req.user.role !== 'admin') {
            return res.status(401).json({ message: 'Not authorized' });
        }

        const applications = await Application.find({ jobId: req.params.jobId })
            .populate('userId', 'name email')
            .sort({ appliedDate: -1 });

        res.json(applications);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
};
// Update application status (Employer only)
exports.updateApplicationStatus = async (req, res) => {
    const { status } = req.body;

    try {
        const application = await Application.findById(req.params.id).populate('jobId');
        if (!application) {
            return res.status(404).json({ message: 'Application not found' });
        }

        // Check authorization
        // application.jobId is the populated Job object
        if (application.jobId.postedBy.toString() !== req.user.id && req.user.role !== 'admin') {
            return res.status(401).json({ message: 'Not authorized to update this application' });
        }

        application.status = status;
        await application.save();

        res.json(application);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
};
