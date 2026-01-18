import { useParams, useNavigate } from 'react-router-dom'
import Navbar from '../components/layout/Navbar'
import ChapterList from '../components/manga/ChapterList'
import { useManga } from '../context/MangaContext'
import './DetailPage.css'

function DetailPage() {
    const { id } = useParams()
    const navigate = useNavigate()
    const { mangaData, loading } = useManga()

    // Find manga by _id (MongoDB) or id (fallback)
    const manga = mangaData.find(m => m._id === id || m.id === parseInt(id))

    if (loading) {
        return (
            <div className="page">
                <Navbar showSearch={false} />
                <main className="container">
                    <p style={{ textAlign: 'center', padding: '2rem' }}>Loading...</p>
                </main>
            </div>
        )
    }

    if (!manga) {
        return (
            <div className="page">
                <Navbar showSearch={false} />
                <main className="container">
                    <p style={{ textAlign: 'center', padding: '2rem' }}>Manga not found</p>
                </main>
            </div>
        )
    }

    const statusIcon = manga.status === 'Ongoing' ? '🔄' : manga.status === 'Completed' ? '✅' : '⏸️'

    return (
        <div className="page">
            <Navbar showSearch={false} />

            <main className="container">
                <div className="manga-detail">
                    <div className="manga-detail-cover">
                        <img
                            src={manga.cover}
                            alt={manga.title}
                            onError={(e) => { e.target.src = 'https://via.placeholder.com/300x450?text=No+Cover' }}
                        />
                    </div>

                    <div className="manga-detail-info">
                        <h1 className="manga-detail-title">{manga.title}</h1>
                        <p className="manga-detail-author">By {manga.author}</p>

                        <div className="manga-detail-meta">
                            <span className={`manga-status ${manga.status.toLowerCase()}`}>
                                {statusIcon} {manga.status}
                            </span>
                        </div>

                        <div className="manga-genres">
                            {manga.genres?.map(genre => (
                                <span key={genre} className="genre-tag">{genre}</span>
                            ))}
                        </div>

                        <p className="manga-description">{manga.description}</p>

                        <ChapterList manga={manga} />
                    </div>
                </div>
            </main>
        </div>
    )
}

export default DetailPage
