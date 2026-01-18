import { createContext, useContext, useState, useEffect, useCallback } from 'react'
import { mangaAPI } from '../services/api'

const MangaContext = createContext()

export function MangaProvider({ children }) {
    const [mangaData, setMangaData] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState(null)

    // Fetch all manga on mount
    const fetchManga = useCallback(async () => {
        try {
            setLoading(true)
            const data = await mangaAPI.getAll()
            setMangaData(data)
            setError(null)
        } catch (err) {
            setError(err.message)
            console.error('Failed to fetch manga:', err)
        } finally {
            setLoading(false)
        }
    }, [])

    useEffect(() => {
        fetchManga()
    }, [fetchManga])

    const addManga = async (manga) => {
        try {
            const newManga = await mangaAPI.create(manga)
            setMangaData(prev => [...prev, newManga])
            return newManga
        } catch (err) {
            throw err
        }
    }

    const updateManga = async (id, updates) => {
        try {
            const updatedManga = await mangaAPI.update(id, updates)
            setMangaData(prev => prev.map(m => m._id === id ? updatedManga : m))
            return updatedManga
        } catch (err) {
            throw err
        }
    }

    const deleteManga = async (id) => {
        try {
            await mangaAPI.delete(id)
            setMangaData(prev => prev.filter(m => m._id !== id))
        } catch (err) {
            throw err
        }
    }

    const getManga = (id) => {
        return mangaData.find(manga => manga._id === id)
    }

    const addChapter = async (mangaId, chapter) => {
        try {
            const updatedManga = await mangaAPI.getById(mangaId)
            setMangaData(prev => prev.map(m => m._id === mangaId ? updatedManga : m))
            return updatedManga
        } catch (err) {
            throw err
        }
    }

    const searchManga = (query) => {
        if (!query.trim()) return mangaData
        return mangaData.filter(m =>
            m.title.toLowerCase().includes(query.toLowerCase()) ||
            m.author.toLowerCase().includes(query.toLowerCase())
        )
    }

    const getFeaturedManga = () => {
        return mangaData.filter(m => m.featured).slice(0, 3)
    }

    const getStats = () => ({
        totalManga: mangaData.length,
        totalChapters: mangaData.reduce((acc, m) => acc + (m.chapters?.length || 0), 0),
        completed: mangaData.filter(m => m.status === 'Completed').length,
        ongoing: mangaData.filter(m => m.status === 'Ongoing').length
    })

    return (
        <MangaContext.Provider value={{
            mangaData,
            loading,
            error,
            fetchManga,
            addManga,
            updateManga,
            deleteManga,
            getManga,
            addChapter,
            searchManga,
            getFeaturedManga,
            getStats
        }}>
            {children}
        </MangaContext.Provider>
    )
}

export function useManga() {
    const context = useContext(MangaContext)
    if (!context) {
        throw new Error('useManga must be used within a MangaProvider')
    }
    return context
}
