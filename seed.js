import mongoose from 'mongoose';
import dotenv from 'dotenv';
import User from './models/User.js';
import Plan from './models/Plan.js';

dotenv.config();

const seedData = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('Connected to MongoDB');

    // Clear existing data
    await User.deleteMany({});
    await Plan.deleteMany({});

    // Create admin user
    const adminUser = new User({
      name: 'Admin User',
      email: 'admin@mobilerecharge.com',
      password: 'admin123',
      phone: '9999999999',
      isAdmin: true,
      balance: 10000
    });
    await adminUser.save();

    // Create sample plans
    const samplePlans = [
      {
        name: 'Basic Prepaid',
        price: 199,
        validity: '28 days',
        data: '1.5GB/day',
        description: 'Perfect for light users with unlimited calls and SMS',
        category: 'prepaid'
      },
      {
        name: 'Premium Prepaid',
        price: 399,
        validity: '56 days',
        data: '2GB/day',
        description: 'Great value pack with extra data and longer validity',
        category: 'prepaid'
      },
      {
        name: 'Ultimate Prepaid',
        price: 599,
        validity: '84 days',
        data: '3GB/day',
        description: 'Maximum data with extended validity for heavy users',
        category: 'prepaid'
      },
      {
        name: 'Postpaid Basic',
        price: 299,
        validity: '30 days',
        data: '25GB',
        description: 'Monthly postpaid plan with rollover data',
        category: 'postpaid'
      },
      {
        name: 'Postpaid Premium',
        price: 499,
        validity: '30 days',
        data: '50GB',
        description: 'Premium postpaid with extra benefits and data',
        category: 'postpaid'
      }
    ];

    await Plan.insertMany(samplePlans);

    console.log('Database seeded successfully!');
    console.log('Admin credentials:');
    console.log('Email: admin@mobilerecharge.com');
    console.log('Password: admin123');
    
    process.exit(0);
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  }
};

seedData();