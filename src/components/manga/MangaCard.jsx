import { useNavigate } from 'react-router-dom'
import './MangaCard.css'

function MangaCard({ manga }) {
    const navigate = useNavigate()
    const mangaId = manga._id || manga.id
    const latestChapter = manga.chapters?.length > 0
        ? manga.chapters[manga.chapters.length - 1].number
        : 0

    return (
        <div className="manga-card" onClick={() => navigate(`/manga/${mangaId}`)}>
            <img
                src={manga.cover}
                alt={manga.title}
                className="manga-card-image"
                onError={(e) => { e.target.src = 'https://via.placeholder.com/180x270?text=No+Cover' }}
            />
            <div className="manga-card-content">
                <h4 className="manga-card-title">{manga.title}</h4>
                <p className="manga-card-chapter">Chapter {latestChapter}</p>
            </div>
        </div>
    )
}

export default MangaCard
