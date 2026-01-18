import express from 'express'
import Manga from '../models/Manga.js'
import { auth, adminOnly } from '../middleware/auth.js'

const router = express.Router()

// Get all manga
router.get('/', async (req, res) => {
    try {
        const { search, featured } = req.query
        let query = {}

        if (search) {
            query = { $text: { $search: search } }
        }
        if (featured === 'true') {
            query.featured = true
        }

        const manga = await Manga.find(query).sort({ createdAt: -1 })
        res.json(manga)
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message })
    }
})

// Get featured manga
router.get('/featured', async (req, res) => {
    try {
        const manga = await Manga.find({ featured: true }).limit(3)
        res.json(manga)
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message })
    }
})

// Get manga stats (for admin dashboard)
router.get('/stats', async (req, res) => {
    try {
        const totalManga = await Manga.countDocuments()
        const completed = await Manga.countDocuments({ status: 'Completed' })
        const ongoing = await Manga.countDocuments({ status: 'Ongoing' })

        // Count total chapters across all manga
        const allManga = await Manga.find({}, 'chapters')
        const totalChapters = allManga.reduce((acc, m) => acc + m.chapters.length, 0)

        res.json({
            totalManga,
            totalChapters,
            completed,
            ongoing
        })
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message })
    }
})

// Get single manga by ID
router.get('/:id', async (req, res) => {
    try {
        const manga = await Manga.findById(req.params.id)
        if (!manga) {
            return res.status(404).json({ message: 'Manga not found' })
        }
        res.json(manga)
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message })
    }
})

// Create new manga (admin only)
router.post('/', auth, adminOnly, async (req, res) => {
    try {
        const { title, author, description, cover, genres, status, featured } = req.body

        const manga = new Manga({
            title,
            author,
            description,
            cover,
            genres: genres || [],
            status: status || 'Ongoing',
            featured: featured || false,
            chapters: []
        })

        await manga.save()
        res.status(201).json(manga)
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message })
    }
})

// Update manga (admin only)
router.put('/:id', auth, adminOnly, async (req, res) => {
    try {
        const { title, author, description, cover, genres, status, featured } = req.body

        const manga = await Manga.findByIdAndUpdate(
            req.params.id,
            { title, author, description, cover, genres, status, featured },
            { new: true, runValidators: true }
        )

        if (!manga) {
            return res.status(404).json({ message: 'Manga not found' })
        }

        res.json(manga)
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message })
    }
})

// Delete manga (admin only)
router.delete('/:id', auth, adminOnly, async (req, res) => {
    try {
        const manga = await Manga.findByIdAndDelete(req.params.id)
        if (!manga) {
            return res.status(404).json({ message: 'Manga not found' })
        }
        res.json({ message: 'Manga deleted successfully' })
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message })
    }
})

// Toggle featured status (admin only)
router.patch('/:id/featured', auth, adminOnly, async (req, res) => {
    try {
        const manga = await Manga.findById(req.params.id)
        if (!manga) {
            return res.status(404).json({ message: 'Manga not found' })
        }

        manga.featured = !manga.featured
        await manga.save()

        res.json(manga)
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message })
    }
})

export default router
