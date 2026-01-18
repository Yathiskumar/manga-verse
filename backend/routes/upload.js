import express from 'express'
import multer from 'multer'
import path from 'path'
import fs from 'fs'
import { fileURLToPath } from 'url'
import { auth, adminOnly } from '../middleware/auth.js'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

const router = express.Router()

// Ensure uploads directory exists
const uploadsDir = path.join(__dirname, '../uploads')
const coversDir = path.join(uploadsDir, 'covers')
const pagesDir = path.join(uploadsDir, 'pages')

    ;[uploadsDir, coversDir, pagesDir].forEach(dir => {
        if (!fs.existsSync(dir)) {
            fs.mkdirSync(dir, { recursive: true })
        }
    })

// Configure multer for covers
const coverStorage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, coversDir)
    },
    filename: (req, file, cb) => {
        const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9)
        cb(null, 'cover-' + uniqueSuffix + path.extname(file.originalname))
    }
})

// Configure multer for chapter pages
const pageStorage = multer.diskStorage({
    destination: (req, file, cb) => {
        const chapterDir = path.join(pagesDir, req.params.mangaId || 'temp')
        if (!fs.existsSync(chapterDir)) {
            fs.mkdirSync(chapterDir, { recursive: true })
        }
        cb(null, chapterDir)
    },
    filename: (req, file, cb) => {
        const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9)
        cb(null, 'page-' + uniqueSuffix + path.extname(file.originalname))
    }
})

const fileFilter = (req, file, cb) => {
    const allowedTypes = ['image/jpeg', 'image/png', 'image/webp', 'image/gif']
    if (allowedTypes.includes(file.mimetype)) {
        cb(null, true)
    } else {
        cb(new Error('Invalid file type. Only JPEG, PNG, WEBP, and GIF are allowed.'), false)
    }
}

const uploadCover = multer({
    storage: coverStorage,
    fileFilter,
    limits: { fileSize: 5 * 1024 * 1024 } // 5MB limit
})

const uploadPages = multer({
    storage: pageStorage,
    fileFilter,
    limits: { fileSize: 10 * 1024 * 1024 } // 10MB limit per file
})

// Upload cover image
router.post('/cover', auth, adminOnly, uploadCover.single('cover'), (req, res) => {
    try {
        if (!req.file) {
            return res.status(400).json({ message: 'No file uploaded' })
        }

        const fileUrl = `/uploads/covers/${req.file.filename}`
        res.json({
            message: 'Cover uploaded successfully',
            url: fileUrl
        })
    } catch (error) {
        res.status(500).json({ message: 'Upload error', error: error.message })
    }
})

// Upload chapter pages
router.post('/pages/:mangaId', auth, adminOnly, uploadPages.array('pages', 100), (req, res) => {
    try {
        if (!req.files || req.files.length === 0) {
            return res.status(400).json({ message: 'No files uploaded' })
        }

        const fileUrls = req.files.map(file =>
            `/uploads/pages/${req.params.mangaId}/${file.filename}`
        )

        res.json({
            message: 'Pages uploaded successfully',
            urls: fileUrls,
            count: fileUrls.length
        })
    } catch (error) {
        res.status(500).json({ message: 'Upload error', error: error.message })
    }
})

// Error handling middleware for multer
router.use((error, req, res, next) => {
    if (error instanceof multer.MulterError) {
        if (error.code === 'LIMIT_FILE_SIZE') {
            return res.status(400).json({ message: 'File too large' })
        }
        return res.status(400).json({ message: error.message })
    }
    next(error)
})

export default router
