import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Button from '../common/Button'
import './ChapterList.css'

function ChapterList({ manga }) {
    const navigate = useNavigate()
    const mangaId = manga._id || manga.id
    const [searchQuery, setSearchQuery] = useState('')

    const formatDate = (dateStr) => {
        const date = new Date(dateStr)
        return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
    }

    // Filter chapters by search query (number or title)
    const filteredChapters = (manga.chapters || []).filter(chapter => {
        if (!searchQuery.trim()) return true
        const query = searchQuery.toLowerCase()
        const matchNumber = chapter.number.toString().includes(query)
        const matchTitle = chapter.title?.toLowerCase().includes(query)
        return matchNumber || matchTitle
    })

    return (
        <div className="chapter-list">
            <div className="chapter-list-header">
                <span>📖 Chapters ({manga.chapters?.length || 0})</span>
            </div>

            {/* Chapter Search */}
            {manga.chapters && manga.chapters.length > 0 && (
                <div className="chapter-search">
                    <input
                        type="text"
                        placeholder="Search by chapter number or title..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="chapter-search-input"
                    />
                </div>
            )}

            {!manga.chapters || manga.chapters.length === 0 ? (
                <div className="empty-state">
                    <p>No chapters available yet</p>
                </div>
            ) : filteredChapters.length === 0 ? (
                <div className="empty-state">
                    <p>No chapters match "{searchQuery}"</p>
                </div>
            ) : (
                filteredChapters.map((chapter, index) => {
                    // Find the actual index in original array for navigation
                    const actualIndex = manga.chapters.findIndex(
                        ch => ch.number === chapter.number
                    )
                    return (
                        <div key={index} className="chapter-item">
                            <div className="chapter-info">
                                <span className="chapter-number">Chapter {chapter.number}</span>
                                {chapter.title && <span className="chapter-title">{chapter.title}</span>}
                                <span className="chapter-date">{formatDate(chapter.date)}</span>
                            </div>
                            <Button
                                variant="primary"
                                size="sm"
                                onClick={() => navigate(`/manga/${mangaId}/read/${actualIndex}`)}
                            >
                                Read
                            </Button>
                        </div>
                    )
                })
            )}
        </div>
    )
}

export default ChapterList
