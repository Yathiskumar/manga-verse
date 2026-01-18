import mongoose from 'mongoose'

const chapterSchema = new mongoose.Schema({
    number: {
        type: Number,
        required: true
    },
    title: {
        type: String,
        default: null
    },
    pages: [{
        type: String  // URLs or file paths
    }],
    date: {
        type: Date,
        default: Date.now
    }
})

const mangaSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true,
        trim: true
    },
    author: {
        type: String,
        required: true,
        trim: true
    },
    description: {
        type: String,
        required: true
    },
    cover: {
        type: String,
        default: 'https://via.placeholder.com/400x600?text=No+Cover'
    },
    genres: [{
        type: String
    }],
    status: {
        type: String,
        enum: ['Ongoing', 'Completed', 'Hiatus'],
        default: 'Ongoing'
    },
    featured: {
        type: Boolean,
        default: false
    },
    chapters: [chapterSchema]
}, {
    timestamps: true
})

// Add text index for search
mangaSchema.index({ title: 'text', author: 'text', description: 'text' })

const Manga = mongoose.model('Manga', mangaSchema)

export default Manga
