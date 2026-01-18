import { useParams, useNavigate } from 'react-router-dom'
import { useManga } from '../context/MangaContext'
import Button from '../components/common/Button'
import './ReaderPage.css'

function ReaderPage() {
    const { id, chapterIndex } = useParams()
    const navigate = useNavigate()
    const { mangaData, loading } = useManga()

    // Find manga by _id (MongoDB) or id (fallback)
    const manga = mangaData.find(m => m._id === id || m.id === parseInt(id))
    const chapterIdx = parseInt(chapterIndex)
    const mangaId = manga?._id || manga?.id

    if (loading) {
        return (
            <div className="page reader-page">
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100vh', color: 'white' }}>
                    Loading...
                </div>
            </div>
        )
    }

    if (!manga || !manga.chapters?.[chapterIdx]) {
        return (
            <div className="page reader-page">
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100vh', color: 'white' }}>
                    Chapter not found
                </div>
            </div>
        )
    }

    const chapter = manga.chapters[chapterIdx]

    const changeChapter = (index) => {
        navigate(`/manga/${mangaId}/read/${index}`)
    }

    const prevChapter = () => {
        if (chapterIdx > 0) {
            navigate(`/manga/${mangaId}/read/${chapterIdx - 1}`)
        }
    }

    const nextChapter = () => {
        if (chapterIdx < manga.chapters.length - 1) {
            navigate(`/manga/${mangaId}/read/${chapterIdx + 1}`)
        }
    }

    const goBack = () => {
        navigate(`/manga/${mangaId}`)
    }

    return (
        <div className="page reader-page">
            <nav className="reader-navbar">
                <div className="reader-nav-left">
                    <button className="reader-back" onClick={goBack}>
                        ← Back
                    </button>
                    <span className="reader-title">{manga.title}</span>
                </div>
                <div className="reader-nav-right">
                    <select
                        className="reader-chapter-select"
                        value={chapterIdx}
                        onChange={(e) => changeChapter(parseInt(e.target.value))}
                    >
                        {manga.chapters.map((ch, i) => (
                            <option key={i} value={i}>
                                Chapter {ch.number}{ch.title ? `: ${ch.title}` : ''}
                            </option>
                        ))}
                    </select>
                    <button
                        className="reader-nav-btn"
                        onClick={prevChapter}
                        disabled={chapterIdx === 0}
                    >
                        ← Prev
                    </button>
                    <button
                        className="reader-nav-btn"
                        onClick={nextChapter}
                        disabled={chapterIdx === manga.chapters.length - 1}
                    >
                        Next →
                    </button>
                </div>
            </nav>

            <div className="reader-content">
                {chapter.pages?.map((page, i) => (
                    <img
                        key={i}
                        src={page}
                        alt={`Page ${i + 1}`}
                        className="reader-page-image"
                        loading="lazy"
                        onError={(e) => { e.target.src = `https://via.placeholder.com/800x1200?text=Page+${i + 1}` }}
                    />
                ))}

                <div className="reader-end">
                    <h3>End of Chapter {chapter.number}</h3>
                    <p>Thanks for reading!</p>
                    <div className="reader-end-actions">
                        {chapterIdx > 0 && (
                            <Button variant="secondary" onClick={prevChapter}>
                                ← Previous Chapter
                            </Button>
                        )}
                        {chapterIdx < manga.chapters.length - 1 && (
                            <Button variant="primary" onClick={nextChapter}>
                                Next Chapter →
                            </Button>
                        )}
                    </div>
                </div>
            </div>
        </div>
    )
}

export default ReaderPage
