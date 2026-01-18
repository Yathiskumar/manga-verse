import './StatsGrid.css'

function StatsGrid({ stats }) {
    return (
        <div className="stats-grid">
            <div className="stat-card">
                <div className="stat-card-icon">📚</div>
                <div className="stat-card-value">{stats.totalManga}</div>
                <div className="stat-card-label">Total Manga</div>
            </div>
            <div className="stat-card">
                <div className="stat-card-icon">📖</div>
                <div className="stat-card-value">{stats.totalChapters}</div>
                <div className="stat-card-label">Total Chapters</div>
            </div>
            <div className="stat-card">
                <div className="stat-card-icon">✅</div>
                <div className="stat-card-value">{stats.completed}</div>
                <div className="stat-card-label">Completed</div>
            </div>
            <div className="stat-card">
                <div className="stat-card-icon">🔄</div>
                <div className="stat-card-value">{stats.ongoing}</div>
                <div className="stat-card-label">Ongoing</div>
            </div>
        </div>
    )
}

export default StatsGrid
