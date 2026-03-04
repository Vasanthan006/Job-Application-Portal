const Job = require('../models/Job');

// Get all jobs
exports.getJobs = async (req, res) => {
    try {
        const jobs = await Job.find().sort({ postedDate: -1 });
        res.json(jobs);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
};

// Get job by ID
exports.getJobById = async (req, res) => {
    try {
        const job = await Job.findById(req.params.id);
        if (!job) {
            return res.status(404).json({ message: 'Job not found' });
        }
        res.json(job);
    } catch (err) {
        console.error(err.message);
        if (err.kind === 'ObjectId') {
            return res.status(404).json({ message: 'Job not found' });
        }
        res.status(500).send('Server Error');
    }
};

// Create a job
exports.createJob = async (req, res) => {
    try {
        // Basic role check
        if (req.user.role !== 'employer' && req.user.role !== 'admin') {
            // For now, allowing all for ease of testing or maybe restricted??
            // Actually, let's enforce it to be safe, or maybe just warn?
            // Let's stick to the plan: User role checking.
            return res.status(403).json({ message: 'Not authorized to post jobs' });
        }

        const {
            title,
            company,
            location,
            salary,
            description,
            requirements,
            benefits,
            type
        } = req.body;

        const newJob = new Job({
            title,
            company,
            location,
            salary,
            description,
            requirements,
            benefits,
            type,
            postedBy: req.user.id
        });

        const job = await newJob.save();
        res.json(job);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
};

// Update a job (optional, but good to have)
exports.updateJob = async (req, res) => {
    try {
        let job = await Job.findById(req.params.id);
        if (!job) {
            return res.status(404).json({ message: 'Job not found' });
        }

        // Check user
        if (job.postedBy.toString() !== req.user.id && req.user.role !== 'admin') {
            return res.status(401).json({ message: 'User not authorized' });
        }

        job = await Job.findByIdAndUpdate(req.params.id, { $set: req.body }, { new: true });
        res.json(job);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
};
// Get jobs posted by current user
exports.getMyPostedJobs = async (req, res) => {
    try {
        const jobs = await Job.find({ postedBy: req.user.id }).sort({ postedDate: -1 });
        // Add application count to each job
        // This is a bit inefficient (N+1), but simple for now. 
        // Aggregation would be better but keeping it simple.
        const jobsWithStats = await Promise.all(jobs.map(async (job) => {
            const applicationCount = await require('../models/Application').countDocuments({ jobId: job._id });
            return {
                ...job.toObject(),
                applicationCount
            };
        }));

        res.json(jobsWithStats);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
};
