import express from 'express'
import jwt from 'jsonwebtoken'
import User from '../models/User.js'
import { auth } from '../middleware/auth.js'

const router = express.Router()

// Register new user
router.post('/register', async (req, res) => {
    try {
        const { username, password } = req.body

        // Check if user exists
        const existingUser = await User.findOne({ username })
        if (existingUser) {
            return res.status(400).json({ message: 'Username already exists' })
        }

        // Create user
        const user = new User({ username, password })
        await user.save()

        // Generate token
        const token = jwt.sign(
            { userId: user._id },
            process.env.JWT_SECRET,
            { expiresIn: '7d' }
        )

        res.status(201).json({
            message: 'User registered successfully',
            user: { id: user._id, username: user.username, role: user.role },
            token
        })
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message })
    }
})

// Login
router.post('/login', async (req, res) => {
    try {
        const { username, password } = req.body

        // Find user
        const user = await User.findOne({ username })
        if (!user) {
            return res.status(401).json({ message: 'Invalid credentials' })
        }

        // Check password
        const isMatch = await user.comparePassword(password)
        if (!isMatch) {
            return res.status(401).json({ message: 'Invalid credentials' })
        }

        // Generate token
        const token = jwt.sign(
            { userId: user._id },
            process.env.JWT_SECRET,
            { expiresIn: '7d' }
        )

        res.json({
            message: 'Login successful',
            user: { id: user._id, username: user.username, role: user.role },
            token
        })
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message })
    }
})

// Get current user
router.get('/me', auth, async (req, res) => {
    res.json({
        user: {
            id: req.user._id,
            username: req.user.username,
            role: req.user.role
        }
    })
})

// Create default admin (for initial setup)
router.post('/setup-admin', async (req, res) => {
    try {
        const adminExists = await User.findOne({ role: 'admin' })
        if (adminExists) {
            return res.status(400).json({ message: 'Admin already exists' })
        }

        const admin = new User({
            username: 'admin',
            password: 'admin',
            role: 'admin'
        })
        await admin.save()

        res.status(201).json({ message: 'Admin user created (username: admin, password: admin)' })
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message })
    }
})

export default router
