const mongoose = require('mongoose');
const dotenv = require('dotenv');
const bcrypt = require('bcryptjs');
const User = require('./models/User');
const Job = require('./models/Job');
const Application = require('./models/Application');

dotenv.config();

mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/jobportal')
    .then(() => console.log('MongoDB connected for seeding'))
    .catch((err) => {
        console.error('MongoDB connection error:', err);
        process.exit(1);
    });

const seedData = async () => {
    try {
        // Clear existing data
        await User.deleteMany({});
        await Job.deleteMany({});
        await Application.deleteMany({});

        console.log('Cleared database');

        // Create Users
        const salt = await bcrypt.genSalt(10);
        const password = await bcrypt.hash('password123', salt);

        const admin = await User.create({
            name: 'Admin User',
            email: 'admin@jobportal.com',
            password,
            role: 'admin'
        });

        const employer = await User.create({
            name: 'TechCorp Recruiter',
            email: 'recruiter@techcorp.com',
            password,
            role: 'employer',
            location: 'San Francisco, CA'
        });

        const candidate = await User.create({
            name: 'John Doe',
            email: 'john.doe@example.com',
            password,
            role: 'candidate',
            location: 'New York, NY',
            phone: '123-456-7890'
        });

        console.log('Created Users');

        // Create Jobs
        const jobs = await Job.create([
            {
                title: 'Senior React Developer',
                company: 'TechCorp Solutions',
                location: 'San Francisco, CA',
                salary: '$120,000 - $150,000',
                description: 'We are looking for an experienced React developer to join our dynamic team.',
                requirements: ['5+ years of React experience', 'TypeScript', 'Node.js'],
                benefits: ['Health Insurance', 'Remote Options', '401k'],
                type: 'Full-time',
                postedBy: employer._id
            },
            {
                title: 'Backend Developer (Node.js)',
                company: 'CloudSync Technologies',
                location: 'Austin, TX',
                salary: '$100,000 - $130,000',
                description: 'Join our backend team to build robust APIs.',
                requirements: ['Node.js', 'Express', 'MongoDB', 'Docker'],
                benefits: ['Unlimited PTO', 'Remote Work'],
                type: 'Full-time',
                postedBy: employer._id
            },
            {
                title: 'UI/UX Designer',
                company: 'Creative Studio',
                location: 'New York, NY',
                salary: '$90,000 - $120,000',
                description: 'Design beautiful user interfaces.',
                requirements: ['Figma', 'Prototyping', 'User Research'],
                benefits: ['Flexible Hours', 'Health Insurance'],
                type: 'Full-time',
                postedBy: employer._id
            }
        ]);

        console.log('Created Jobs');

        console.log('Database seeded successfully');
        process.exit(0);
    } catch (err) {
        console.error('Error seeding database:', err);
        process.exit(1);
    }
};

seedData();
