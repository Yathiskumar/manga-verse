import { Routes, Route, Navigate } from 'react-router-dom'
import HomePage from './pages/HomePage'
import DetailPage from './pages/DetailPage'
import ReaderPage from './pages/ReaderPage'
import LoginPage from './pages/LoginPage'
import AdminDashboard from './pages/AdminDashboard'
import CreateMangaPage from './pages/CreateMangaPage'
import UploadChapterPage from './pages/UploadChapterPage'
import { useAuth } from './context/AuthContext'
import Toast from './components/common/Toast'
import Modal from './components/common/Modal'

// Protected Route wrapper
function ProtectedRoute({ children }) {
    const { isLoggedIn } = useAuth()
    if (!isLoggedIn) {
        return <Navigate to="/login" replace />
    }
    return children
}

function App() {
    return (
        <>
            <Routes>
                <Route path="/" element={<HomePage />} />
                <Route path="/manga/:id" element={<DetailPage />} />
                <Route path="/manga/:id/read/:chapterIndex" element={<ReaderPage />} />
                <Route path="/login" element={<LoginPage />} />
                <Route path="/admin" element={
                    <ProtectedRoute>
                        <AdminDashboard />
                    </ProtectedRoute>
                } />
                <Route path="/admin/manga/new" element={
                    <ProtectedRoute>
                        <CreateMangaPage />
                    </ProtectedRoute>
                } />
                <Route path="/admin/manga/:id/edit" element={
                    <ProtectedRoute>
                        <CreateMangaPage />
                    </ProtectedRoute>
                } />
                <Route path="/admin/manga/:id/upload" element={
                    <ProtectedRoute>
                        <UploadChapterPage />
                    </ProtectedRoute>
                } />
            </Routes>
            <Toast />
            <Modal />
        </>
    )
}

export default App
