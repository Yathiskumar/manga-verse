import { useNavigate } from 'react-router-dom'
import './FeaturedCard.css'

function FeaturedCard({ manga }) {
    const navigate = useNavigate()
    const mangaId = manga._id || manga.id

    return (
        <div className="featured-card" onClick={() => navigate(`/manga/${mangaId}`)}>
            <img
                src={manga.cover}
                alt={manga.title}
                className="featured-card-image"
                onError={(e) => { e.target.src = 'https://via.placeholder.com/140x200?text=No+Cover' }}
            />
            <div className="featured-card-content">
                <span className="featured-badge">⭐ Featured</span>
                <h3 className="featured-card-title">{manga.title}</h3>
                <p className="featured-card-meta">By {manga.author} • {manga.chapters?.length || 0} chapters</p>
                <p className="featured-card-desc">{manga.description}</p>
            </div>
        </div>
    )
}

export default FeaturedCard
