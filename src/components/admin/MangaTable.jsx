import { useNavigate } from 'react-router-dom'
import Button from '../common/Button'
import { useManga } from '../../context/MangaContext'
import { useToast } from '../../context/ToastContext'
import { mangaAPI } from '../../services/api'
import './MangaTable.css'

function MangaTable() {
    const { mangaData, fetchManga } = useManga()
    const { showModal, showToast } = useToast()
    const navigate = useNavigate()

    const confirmDelete = (manga) => {
        showModal(
            'Delete Manga',
            `Are you sure you want to delete "${manga.title}"? This action cannot be undone.`,
            async () => {
                try {
                    await mangaAPI.delete(manga._id)
                    await fetchManga()
                    showToast('Manga deleted successfully', 'success')
                } catch (error) {
                    showToast(error.message || 'Failed to delete manga', 'error')
                }
            }
        )
    }

    return (
        <div className="admin-table-container">
            <div className="admin-table-header">
                <h3 className="admin-table-title">Manga Library</h3>
                <Button variant="primary" onClick={() => navigate('/admin/manga/new')}>
                    + Create New Manga
                </Button>
            </div>
            <table className="admin-table">
                <thead>
                    <tr>
                        <th>Cover</th>
                        <th>Title</th>
                        <th>Author</th>
                        <th>Status</th>
                        <th>Chapters</th>
                        <th>Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {mangaData.map(manga => (
                        <tr key={manga._id}>
                            <td>
                                <img
                                    src={manga.cover}
                                    alt={manga.title}
                                    className="table-cover"
                                    onError={(e) => { e.target.src = 'https://via.placeholder.com/50x70?text=?' }}
                                />
                            </td>
                            <td><strong>{manga.title}</strong></td>
                            <td>{manga.author}</td>
                            <td>
                                <span className={`manga-status ${manga.status.toLowerCase()}`}>
                                    {manga.status}
                                </span>
                            </td>
                            <td>{manga.chapters?.length || 0}</td>
                            <td>
                                <div className="table-actions">
                                    <Button
                                        variant="secondary"
                                        size="sm"
                                        onClick={() => navigate(`/admin/manga/${manga._id}/upload`)}
                                    >
                                        + Chapter
                                    </Button>
                                    <Button
                                        variant="secondary"
                                        size="sm"
                                        onClick={() => navigate(`/admin/manga/${manga._id}/edit`)}
                                    >
                                        Edit
                                    </Button>
                                    <Button
                                        variant="danger"
                                        size="sm"
                                        onClick={() => confirmDelete(manga)}
                                    >
                                        Delete
                                    </Button>
                                </div>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    )
}

export default MangaTable
