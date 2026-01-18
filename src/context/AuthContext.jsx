import { createContext, useContext, useState, useEffect } from 'react'
import { authAPI } from '../services/api'

const AuthContext = createContext()

export function AuthProvider({ children }) {
    const [isLoggedIn, setIsLoggedIn] = useState(false)
    const [user, setUser] = useState(null)
    const [loading, setLoading] = useState(true)

    // Check if user is already logged in on mount
    useEffect(() => {
        const token = localStorage.getItem('token')
        if (token) {
            authAPI.getMe()
                .then(data => {
                    setUser(data.user)
                    setIsLoggedIn(true)
                })
                .catch(() => {
                    localStorage.removeItem('token')
                })
                .finally(() => setLoading(false))
        } else {
            setLoading(false)
        }
    }, [])

    const login = async (username, password) => {
        try {
            const data = await authAPI.login(username, password)
            localStorage.setItem('token', data.token)
            setUser(data.user)
            setIsLoggedIn(true)
            return true
        } catch (error) {
            console.error('Login error:', error)
            return false
        }
    }

    const logout = () => {
        localStorage.removeItem('token')
        setUser(null)
        setIsLoggedIn(false)
    }

    return (
        <AuthContext.Provider value={{ isLoggedIn, user, loading, login, logout }}>
            {children}
        </AuthContext.Provider>
    )
}

export function useAuth() {
    const context = useContext(AuthContext)
    if (!context) {
        throw new Error('useAuth must be used within an AuthProvider')
    }
    return context
}
