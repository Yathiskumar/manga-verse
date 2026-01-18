import { useState } from 'react'
import Navbar from '../components/layout/Navbar'
import FeaturedCard from '../components/manga/FeaturedCard'
import MangaGrid from '../components/manga/MangaGrid'
import { useManga } from '../context/MangaContext'
import './HomePage.css'

function HomePage() {
    const [searchQuery, setSearchQuery] = useState('')
    const { mangaData, searchManga, getFeaturedManga } = useManga()

    const featuredManga = getFeaturedManga()
    const displayedManga = searchQuery ? searchManga(searchQuery) : mangaData

    return (
        <div className="page">
            <Navbar searchValue={searchQuery} onSearch={setSearchQuery} />

            <main>
                {/* Featured Section */}
                <section className="featured-section">
                    <div className="container">
                        <div className="section-header">
                            <h2 className="section-title">
                                <span className="section-title-icon">⭐</span>
                                Featured Manga
                            </h2>
                        </div>
                        <div className="featured-grid">
                            {featuredManga.map(manga => (
                                <FeaturedCard key={manga.id} manga={manga} />
                            ))}
                        </div>
                    </div>
                </section>

                {/* All Manga Section */}
                <section className="section">
                    <div className="container">
                        <div className="section-header">
                            <h2 className="section-title">
                                <span className="section-title-icon">📖</span>
                                {searchQuery ? `Search Results for "${searchQuery}"` : 'All Manga'}
                            </h2>
                        </div>
                        <MangaGrid mangaList={displayedManga} />
                    </div>
                </section>
            </main>
        </div>
    )
}

export default HomePage
