const mongoose = require('mongoose');

const applicationSchema = new mongoose.Schema({
    jobId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Job',
        required: true
    },
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    status: {
        type: String,
        enum: ['applied', 'under_review', 'interview', 'rejected', 'accepted'],
        default: 'applied'
    },
    appliedDate: {
        type: Date,
        default: Date.now
    },
    resume: {
        type: String // URL to resume file
    },
    fullName: {
        type: String,
        required: true
    },
    email: {
        type: String,
        required: true
    },
    phone: {
        type: String,
        required: true
    },
    coverLetter: {
        type: String
    },
    yearsOfExperience: {
        type: String
    },
    notes: {
        type: String
    }
});

module.exports = mongoose.model('Application', applicationSchema);
