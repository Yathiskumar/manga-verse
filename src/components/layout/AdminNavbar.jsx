import { Link } from 'react-router-dom'
import './AdminNavbar.css'
import { useAuth } from '../../context/AuthContext'
import { useToast } from '../../context/ToastContext'
import { useNavigate } from 'react-router-dom'

function AdminNavbar({ showBackLink = false }) {
    const { logout } = useAuth()
    const { showToast } = useToast()
    const navigate = useNavigate()

    const handleLogout = () => {
        logout()
        showToast('Logged out successfully', 'success')
        navigate('/')
    }

    return (
        <nav className="navbar admin-navbar">
            <Link to="/admin" className="nav-brand">
                <div className="nav-logo">⚙️</div>
                <span className="nav-title">MANGA<span>VERSE</span> Admin</span>
            </Link>

            <div className="nav-actions">
                {showBackLink ? (
                    <Link to="/admin" className="nav-link">← Back to Dashboard</Link>
                ) : (
                    <>
                        <Link to="/" className="nav-link">View Site</Link>
                        <button className="nav-link" onClick={handleLogout}>Logout</button>
                    </>
                )}
            </div>
        </nav>
    )
}

export default AdminNavbar
