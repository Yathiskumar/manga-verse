import { Link } from 'react-router-dom'
import './Navbar.css'

function Navbar({ searchValue = '', onSearch = null, showSearch = true }) {
    return (
        <nav className="navbar">
            <Link to="/" className="nav-brand">
                <div className="nav-logo">📚</div>
                <span className="nav-title">MANGA<span>VERSE</span></span>
            </Link>

            {showSearch && (
                <div className="nav-search">
                    <span className="nav-search-icon">🔍</span>
                    <input
                        type="text"
                        placeholder="Search manga titles..."
                        value={searchValue}
                        onChange={e => onSearch?.(e.target.value)}
                    />
                </div>
            )}

            <div className="nav-actions">
                <Link to="/login" className="nav-link">Admin</Link>
            </div>
        </nav>
    )
}

export default Navbar
