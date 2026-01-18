import { useState, useCallback } from 'react'
import './FileUpload.css'

function FileUpload({ files, setFiles }) {
    const [isDragOver, setIsDragOver] = useState(false)

    const handleFiles = useCallback((fileList) => {
        Array.from(fileList).forEach(file => {
            if (!file.type.startsWith('image/')) return

            const reader = new FileReader()
            reader.onload = (e) => {
                setFiles(prev => [...prev, {
                    name: file.name,
                    data: e.target.result
                }])
            }
            reader.readAsDataURL(file)
        })
    }, [setFiles])

    const handleDragOver = (e) => {
        e.preventDefault()
        setIsDragOver(true)
    }

    const handleDragLeave = () => {
        setIsDragOver(false)
    }

    const handleDrop = (e) => {
        e.preventDefault()
        setIsDragOver(false)
        handleFiles(e.dataTransfer.files)
    }

    const handleClick = () => {
        document.getElementById('fileInput').click()
    }

    const handleFileChange = (e) => {
        handleFiles(e.target.files)
    }

    const removeFile = (index) => {
        setFiles(prev => prev.filter((_, i) => i !== index))
    }

    return (
        <div className="form-group">
            <label className="form-label">Page Images</label>
            <div
                className={`file-upload ${isDragOver ? 'dragover' : ''}`}
                onClick={handleClick}
                onDragOver={handleDragOver}
                onDragLeave={handleDragLeave}
                onDrop={handleDrop}
            >
                <div className="file-upload-icon">📁</div>
                <p className="file-upload-text">Drag & drop images here or click to browse</p>
                <p className="file-upload-hint">Supports: JPG, PNG, WEBP</p>
                <input
                    type="file"
                    id="fileInput"
                    multiple
                    accept="image/*"
                    onChange={handleFileChange}
                    style={{ display: 'none' }}
                />
            </div>

            {files.length > 0 && (
                <div className="file-preview">
                    {files.map((file, index) => (
                        <div key={index} className="file-preview-item">
                            <img src={file.data} alt={`Page ${index + 1}`} />
                            <span className="file-preview-number">{index + 1}</span>
                            <button
                                className="file-preview-remove"
                                onClick={(e) => { e.stopPropagation(); removeFile(index); }}
                            >
                                ×
                            </button>
                        </div>
                    ))}
                </div>
            )}
        </div>
    )
}

export default FileUpload
