
import mongoose from 'mongoose';
import dotenv from 'dotenv';
import User from '../models/User.js';

dotenv.config();

const demoUsers = [
    {
        firstName: 'Admin',
        lastName: 'User',
        email: 'admin@demo.com',
        password: 'Demo@12345',
        role: 'ADMIN',
        enabled: true
    },
    {
        firstName: 'Agent',
        lastName: 'User',
        email: 'agent@demo.com',
        password: 'Demo@12345',
        role: 'AGENT',
        enabled: true
    },
    {
        firstName: 'Client',
        lastName: 'User',
        email: 'user@demo.com',
        password: 'Demo@12345',
        role: 'USER',
        enabled: true
    }
];

async function seedDemoUsers() {
    try {
        if (!process.env.MONGODB_URI) {
            throw new Error('MONGODB_URI is missing from .env');
        }

        await mongoose.connect(process.env.MONGODB_URI);

        console.log('Connected to MongoDB.');

        for (const userData of demoUsers) {
            const existingUser = await User.findOne({
                email: userData.email
            });

            if (existingUser) {
                console.log(`Already exists: ${userData.email}`);
                continue;
            }

            const user = new User(userData);
            await user.save();

            console.log(`Created: ${userData.email}`);
        }

        console.log('\nDemo users seeding completed safely.');
    } catch (error) {
        console.error('Seeding failed:', error.message);
        process.exitCode = 1;
    } finally {
        await mongoose.disconnect();
    }
}

seedDemoUsers();
