import AdminNavbar from '../components/layout/AdminNavbar'
import StatsGrid from '../components/admin/StatsGrid'
import MangaTable from '../components/admin/MangaTable'
import { useManga } from '../context/MangaContext'
import './AdminDashboard.css'

function AdminDashboard() {
    const { getStats } = useManga()
    const stats = getStats()

    return (
        <div className="page admin-page">
            <AdminNavbar />

            <div className="admin-content">
                <div className="container">
                    <StatsGrid stats={stats} />
                    <MangaTable />
                </div>
            </div>
        </div>
    )
}

export default AdminDashboard
