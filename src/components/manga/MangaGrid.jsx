import MangaCard from './MangaCard'
import './MangaGrid.css'

function MangaGrid({ mangaList }) {
    if (mangaList.length === 0) {
        return (
            <div className="manga-grid">
                <div className="empty-state">
                    <div className="empty-state-icon">📚</div>
                    <p className="empty-state-text">No manga found</p>
                </div>
            </div>
        )
    }

    return (
        <div className="manga-grid">
            {mangaList.map(manga => (
                <MangaCard key={manga.id} manga={manga} />
            ))}
        </div>
    )
}

export default MangaGrid
