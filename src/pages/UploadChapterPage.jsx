import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import AdminNavbar from '../components/layout/AdminNavbar'
import FormInput from '../components/common/FormInput'
import FileUpload from '../components/admin/FileUpload'
import Button from '../components/common/Button'
import { useManga } from '../context/MangaContext'
import { useToast } from '../context/ToastContext'
import { chapterAPI, uploadAPI } from '../services/api'
import './UploadChapterPage.css'

function UploadChapterPage() {
    const { id } = useParams()
    const navigate = useNavigate()
    const { getManga, fetchManga } = useManga()
    const { showToast } = useToast()

    const manga = getManga(id)

    const [chapterNumber, setChapterNumber] = useState(1)
    const [chapterTitle, setChapterTitle] = useState('')
    const [files, setFiles] = useState([])
    const [uploading, setUploading] = useState(false)
    const [progress, setProgress] = useState(0)

    useEffect(() => {
        if (manga) {
            setChapterNumber(manga.chapters?.length + 1 || 1)
        }
    }, [manga])

    if (!manga) {
        return (
            <div className="page admin-page">
                <AdminNavbar showBackLink />
                <div className="form-page">
                    <p>Loading...</p>
                </div>
            </div>
        )
    }

    const handleSubmit = async (e) => {
        e.preventDefault()
        setUploading(true)
        setProgress(0)

        try {
            // If there are actual files, upload them
            let pageUrls = []
            if (files.length > 0 && files[0].file) {
                const realFiles = files.filter(f => f.file).map(f => f.file)
                const uploadResult = await uploadAPI.uploadPages(id, realFiles)
                pageUrls = uploadResult.urls
            } else {
                // Use the data URLs for demo
                pageUrls = files.map(f => f.data)
            }

            setProgress(50)

            // Add chapter
            await chapterAPI.add(id, {
                number: chapterNumber,
                title: chapterTitle || null,
                pages: pageUrls
            })

            setProgress(100)
            await fetchManga()
            showToast('Chapter uploaded successfully!', 'success')
            setTimeout(() => navigate('/admin'), 500)
        } catch (error) {
            showToast(error.message || 'Failed to upload chapter', 'error')
        } finally {
            setUploading(false)
        }
    }

    return (
        <div className="page admin-page">
            <AdminNavbar showBackLink />

            <div className="form-page">
                <div className="form-card">
                    <h2 className="form-title">Upload Chapter</h2>
                    <p className="upload-manga-info">
                        Uploading chapter for: <strong>{manga.title}</strong>
                    </p>

                    <form onSubmit={handleSubmit}>
                        <div className="form-row">
                            <FormInput
                                label="Chapter Number"
                                type="number"
                                id="chapterNumber"
                                value={chapterNumber}
                                onChange={(e) => setChapterNumber(parseInt(e.target.value))}
                                min="1"
                                required
                            />
                            <FormInput
                                label="Chapter Title (Optional)"
                                id="chapterTitle"
                                value={chapterTitle}
                                onChange={(e) => setChapterTitle(e.target.value)}
                                placeholder="The Beginning"
                            />
                        </div>

                        <div className="form-row full">
                            <FileUpload files={files} setFiles={setFiles} />
                        </div>

                        {uploading && (
                            <div className="progress-bar">
                                <div
                                    className="progress-bar-fill"
                                    style={{ width: `${progress}%` }}
                                />
                            </div>
                        )}

                        <div className="form-row form-actions">
                            <Button type="button" variant="secondary" onClick={() => navigate('/admin')}>
                                Cancel
                            </Button>
                            <Button type="submit" variant="primary" disabled={uploading}>
                                {uploading ? 'Uploading...' : 'Upload Chapter'}
                            </Button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    )
}

export default UploadChapterPage
