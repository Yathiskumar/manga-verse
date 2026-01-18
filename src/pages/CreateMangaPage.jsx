import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import AdminNavbar from '../components/layout/AdminNavbar'
import FormInput from '../components/common/FormInput'
import Button from '../components/common/Button'
import { useManga } from '../context/MangaContext'
import { useToast } from '../context/ToastContext'
import { mangaAPI } from '../services/api'
import { GENRES, STATUSES } from '../data/sampleManga'
import './CreateMangaPage.css'

function CreateMangaPage() {
    const { id } = useParams()
    const navigate = useNavigate()
    const { getManga, fetchManga } = useManga()
    const { showToast } = useToast()

    const isEdit = !!id
    const existingManga = isEdit ? getManga(id) : null

    const [formData, setFormData] = useState({
        title: '',
        author: '',
        description: '',
        cover: '',
        genres: [],
        status: 'Ongoing'
    })
    const [submitting, setSubmitting] = useState(false)

    useEffect(() => {
        if (existingManga) {
            setFormData({
                title: existingManga.title,
                author: existingManga.author,
                description: existingManga.description,
                cover: existingManga.cover,
                genres: existingManga.genres || [],
                status: existingManga.status
            })
        }
    }, [existingManga])

    const handleSubmit = async (e) => {
        e.preventDefault()
        setSubmitting(true)

        try {
            const mangaData = {
                ...formData,
                cover: formData.cover || 'https://via.placeholder.com/400x600?text=No+Cover'
            }

            if (isEdit) {
                await mangaAPI.update(id, mangaData)
                showToast('Manga updated successfully!', 'success')
            } else {
                await mangaAPI.create(mangaData)
                showToast('Manga created successfully!', 'success')
            }

            await fetchManga()
            navigate('/admin')
        } catch (error) {
            showToast(error.message || 'Failed to save manga', 'error')
        } finally {
            setSubmitting(false)
        }
    }

    const toggleGenre = (genre) => {
        setFormData(prev => ({
            ...prev,
            genres: prev.genres.includes(genre)
                ? prev.genres.filter(g => g !== genre)
                : [...prev.genres, genre]
        }))
    }

    return (
        <div className="page admin-page">
            <AdminNavbar showBackLink />

            <div className="form-page">
                <div className="form-card">
                    <h2 className="form-title">{isEdit ? 'Edit Manga' : 'Create New Manga'}</h2>

                    <form onSubmit={handleSubmit}>
                        <div className="form-row">
                            <FormInput
                                label="Title"
                                id="mangaTitle"
                                value={formData.title}
                                onChange={(e) => setFormData(prev => ({ ...prev, title: e.target.value }))}
                                placeholder="Enter manga title"
                                required
                            />
                            <FormInput
                                label="Author"
                                id="mangaAuthor"
                                value={formData.author}
                                onChange={(e) => setFormData(prev => ({ ...prev, author: e.target.value }))}
                                placeholder="Enter author name"
                                required
                            />
                        </div>

                        <div className="form-row full">
                            <FormInput
                                label="Description"
                                type="textarea"
                                id="mangaDescription"
                                value={formData.description}
                                onChange={(e) => setFormData(prev => ({ ...prev, description: e.target.value }))}
                                placeholder="Enter manga description"
                                required
                            />
                        </div>

                        <div className="form-row full">
                            <FormInput
                                label="Cover Image URL"
                                type="url"
                                id="mangaCover"
                                value={formData.cover}
                                onChange={(e) => setFormData(prev => ({ ...prev, cover: e.target.value }))}
                                placeholder="https://example.com/cover.jpg"
                            />
                        </div>

                        <div className="form-row full">
                            <div className="form-group">
                                <label className="form-label">Genres</label>
                                <div className="checkbox-group">
                                    {GENRES.map(genre => (
                                        <label
                                            key={genre}
                                            className={`checkbox-item ${formData.genres.includes(genre) ? 'checked' : ''}`}
                                        >
                                            <input
                                                type="checkbox"
                                                checked={formData.genres.includes(genre)}
                                                onChange={() => toggleGenre(genre)}
                                            />
                                            {genre}
                                        </label>
                                    ))}
                                </div>
                            </div>
                        </div>

                        <div className="form-row full">
                            <div className="form-group">
                                <label className="form-label">Status</label>
                                <div className="radio-group">
                                    {STATUSES.map(status => (
                                        <label
                                            key={status}
                                            className={`radio-item ${formData.status === status ? 'checked' : ''}`}
                                        >
                                            <input
                                                type="radio"
                                                name="status"
                                                value={status}
                                                checked={formData.status === status}
                                                onChange={(e) => setFormData(prev => ({ ...prev, status: e.target.value }))}
                                            />
                                            {status}
                                        </label>
                                    ))}
                                </div>
                            </div>
                        </div>

                        <div className="form-row form-actions">
                            <Button type="button" variant="secondary" onClick={() => navigate('/admin')}>
                                Cancel
                            </Button>
                            <Button type="submit" variant="primary" disabled={submitting}>
                                {submitting ? 'Saving...' : 'Save Manga'}
                            </Button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    )
}

export default CreateMangaPage
