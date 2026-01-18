// API URL - Change this to your Render backend URL after deployment
const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api'

// Get stored auth token
const getToken = () => localStorage.getItem('token')

// API request helper with auth
async function apiRequest(endpoint, options = {}) {
    const token = getToken()

    const config = {
        ...options,
        headers: {
            'Content-Type': 'application/json',
            ...(token && { Authorization: `Bearer ${token}` }),
            ...options.headers
        }
    }

    const response = await fetch(`${API_URL}${endpoint}`, config)
    const data = await response.json()

    if (!response.ok) {
        throw new Error(data.message || 'API request failed')
    }

    return data
}

// Auth API
export const authAPI = {
    login: (username, password) =>
        apiRequest('/auth/login', {
            method: 'POST',
            body: JSON.stringify({ username, password })
        }),

    register: (username, password) =>
        apiRequest('/auth/register', {
            method: 'POST',
            body: JSON.stringify({ username, password })
        }),

    getMe: () => apiRequest('/auth/me'),

    setupAdmin: () => apiRequest('/auth/setup-admin', { method: 'POST' })
}

// Manga API
export const mangaAPI = {
    getAll: (search = '') =>
        apiRequest(`/manga${search ? `?search=${encodeURIComponent(search)}` : ''}`),

    getFeatured: () => apiRequest('/manga/featured'),

    getStats: () => apiRequest('/manga/stats'),

    getById: (id) => apiRequest(`/manga/${id}`),

    create: (mangaData) =>
        apiRequest('/manga', {
            method: 'POST',
            body: JSON.stringify(mangaData)
        }),

    update: (id, mangaData) =>
        apiRequest(`/manga/${id}`, {
            method: 'PUT',
            body: JSON.stringify(mangaData)
        }),

    delete: (id) =>
        apiRequest(`/manga/${id}`, { method: 'DELETE' }),

    toggleFeatured: (id) =>
        apiRequest(`/manga/${id}/featured`, { method: 'PATCH' })
}

// Chapter API
export const chapterAPI = {
    get: (mangaId, chapterIndex) =>
        apiRequest(`/chapters/${mangaId}/${chapterIndex}`),

    add: (mangaId, chapterData) =>
        apiRequest(`/chapters/${mangaId}`, {
            method: 'POST',
            body: JSON.stringify(chapterData)
        }),

    update: (mangaId, chapterIndex, chapterData) =>
        apiRequest(`/chapters/${mangaId}/${chapterIndex}`, {
            method: 'PUT',
            body: JSON.stringify(chapterData)
        }),

    delete: (mangaId, chapterIndex) =>
        apiRequest(`/chapters/${mangaId}/${chapterIndex}`, { method: 'DELETE' })
}

// Upload API
export const uploadAPI = {
    uploadCover: async (file) => {
        const formData = new FormData()
        formData.append('cover', file)

        const response = await fetch(`${API_URL}/upload/cover`, {
            method: 'POST',
            headers: {
                Authorization: `Bearer ${getToken()}`
            },
            body: formData
        })

        if (!response.ok) {
            throw new Error('Cover upload failed')
        }

        return response.json()
    },

    uploadPages: async (mangaId, files) => {
        const formData = new FormData()
        files.forEach(file => formData.append('pages', file))

        const response = await fetch(`${API_URL}/upload/pages/${mangaId}`, {
            method: 'POST',
            headers: {
                Authorization: `Bearer ${getToken()}`
            },
            body: formData
        })

        if (!response.ok) {
            throw new Error('Pages upload failed')
        }

        return response.json()
    }
}

export default { authAPI, mangaAPI, chapterAPI, uploadAPI }
