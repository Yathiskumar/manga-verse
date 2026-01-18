import express from 'express'
import Manga from '../models/Manga.js'
import { auth, adminOnly } from '../middleware/auth.js'

const router = express.Router()

// Add chapter to manga (admin only)
router.post('/:mangaId', auth, adminOnly, async (req, res) => {
    try {
        const { number, title, pages } = req.body

        const manga = await Manga.findById(req.params.mangaId)
        if (!manga) {
            return res.status(404).json({ message: 'Manga not found' })
        }

        // Check if chapter number already exists
        const existingChapter = manga.chapters.find(ch => ch.number === number)
        if (existingChapter) {
            return res.status(400).json({ message: 'Chapter number already exists' })
        }

        // Add chapter
        manga.chapters.push({
            number,
            title: title || null,
            pages: pages || [],
            date: new Date()
        })

        // Sort chapters by number
        manga.chapters.sort((a, b) => a.number - b.number)

        await manga.save()
        res.status(201).json(manga)
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message })
    }
})

// Get specific chapter
router.get('/:mangaId/:chapterIndex', async (req, res) => {
    try {
        const manga = await Manga.findById(req.params.mangaId)
        if (!manga) {
            return res.status(404).json({ message: 'Manga not found' })
        }

        const chapterIndex = parseInt(req.params.chapterIndex)
        if (chapterIndex < 0 || chapterIndex >= manga.chapters.length) {
            return res.status(404).json({ message: 'Chapter not found' })
        }

        res.json({
            manga: {
                id: manga._id,
                title: manga.title,
                totalChapters: manga.chapters.length
            },
            chapter: manga.chapters[chapterIndex],
            chapterIndex,
            hasNext: chapterIndex < manga.chapters.length - 1,
            hasPrev: chapterIndex > 0
        })
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message })
    }
})

// Update chapter (admin only)
router.put('/:mangaId/:chapterIndex', auth, adminOnly, async (req, res) => {
    try {
        const { number, title, pages } = req.body

        const manga = await Manga.findById(req.params.mangaId)
        if (!manga) {
            return res.status(404).json({ message: 'Manga not found' })
        }

        const chapterIndex = parseInt(req.params.chapterIndex)
        if (chapterIndex < 0 || chapterIndex >= manga.chapters.length) {
            return res.status(404).json({ message: 'Chapter not found' })
        }

        // Update chapter
        if (number !== undefined) manga.chapters[chapterIndex].number = number
        if (title !== undefined) manga.chapters[chapterIndex].title = title
        if (pages !== undefined) manga.chapters[chapterIndex].pages = pages

        // Re-sort chapters
        manga.chapters.sort((a, b) => a.number - b.number)

        await manga.save()
        res.json(manga)
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message })
    }
})

// Delete chapter (admin only)
router.delete('/:mangaId/:chapterIndex', auth, adminOnly, async (req, res) => {
    try {
        const manga = await Manga.findById(req.params.mangaId)
        if (!manga) {
            return res.status(404).json({ message: 'Manga not found' })
        }

        const chapterIndex = parseInt(req.params.chapterIndex)
        if (chapterIndex < 0 || chapterIndex >= manga.chapters.length) {
            return res.status(404).json({ message: 'Chapter not found' })
        }

        manga.chapters.splice(chapterIndex, 1)
        await manga.save()

        res.json({ message: 'Chapter deleted successfully', manga })
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message })
    }
})

export default router
