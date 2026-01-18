import { createContext, useContext, useState, useCallback } from 'react'

const ToastContext = createContext()

export function ToastProvider({ children }) {
    const [toasts, setToasts] = useState([])
    const [modal, setModal] = useState(null)

    const showToast = useCallback((message, type = 'success') => {
        const id = Date.now()
        setToasts(prev => [...prev, { id, message, type }])
        setTimeout(() => {
            setToasts(prev => prev.filter(t => t.id !== id))
        }, 3000)
    }, [])

    const removeToast = useCallback((id) => {
        setToasts(prev => prev.filter(t => t.id !== id))
    }, [])

    const showModal = useCallback((title, text, onConfirm) => {
        setModal({ title, text, onConfirm })
    }, [])

    const closeModal = useCallback(() => {
        setModal(null)
    }, [])

    const confirmModal = useCallback(() => {
        if (modal?.onConfirm) {
            modal.onConfirm()
        }
        setModal(null)
    }, [modal])

    return (
        <ToastContext.Provider value={{
            toasts,
            showToast,
            removeToast,
            modal,
            showModal,
            closeModal,
            confirmModal
        }}>
            {children}
        </ToastContext.Provider>
    )
}

export function useToast() {
    const context = useContext(ToastContext)
    if (!context) {
        throw new Error('useToast must be used within a ToastProvider')
    }
    return context
}
