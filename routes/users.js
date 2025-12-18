import express from 'express';
import User from '../models/User.js';
import { authenticate, adminOnly } from '../middleware/auth.js';

const router = express.Router();

// Get all users (Admin only)
router.get('/', authenticate, adminOnly, async (req, res) => {
  try {
    const users = await User.find().select('-password');
    res.json(users);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get user stats (Admin only)
router.get('/stats', authenticate, adminOnly, async (req, res) => {
  try {
    const totalUsers = await User.countDocuments();
    const adminUsers = await User.countDocuments({ isAdmin: true });
    const regularUsers = totalUsers - adminUsers;
    
    res.json({
      totalUsers,
      adminUsers,
      regularUsers
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

export default router;