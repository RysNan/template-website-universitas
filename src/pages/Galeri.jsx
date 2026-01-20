import { useState } from 'react';
import './Galeri.css';

const Galeri = () => {
    const [activeFilter, setActiveFilter] = useState('semua');

    const categories = [
        { id: 'semua', name: 'Semua' },
        { id: 'kampus', name: 'Kampus' },
        { id: 'kegiatan', name: 'Kegiatan' },
        { id: 'fasilitas', name: 'Fasilitas' },
        { id: 'wisuda', name: 'Wisuda' },
    ];

    const galleryItems = [
        {
            id: 1,
            category: 'kampus',
            title: 'Gedung Rektorat',
            image: 'https://images.unsplash.com/photo-1562774053-701939374585?w=600&h=400&fit=crop',
        },
        {
            id: 2,
            category: 'kegiatan',
            title: 'Dies Natalis Universitas',
            image: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=600&h=400&fit=crop',
        },
        {
            id: 3,
            category: 'fasilitas',
            title: 'Perpustakaan Pusat',
            image: 'https://images.unsplash.com/photo-1521587760476-6c12a4b040da?w=600&h=400&fit=crop',
        },
        {
            id: 4,
            category: 'wisuda',
            title: 'Wisuda Periode Januari 2026',
            image: 'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=600&h=400&fit=crop',
        },
        {
            id: 5,
            category: 'kampus',
            title: 'Taman Kampus',
            image: 'https://images.unsplash.com/photo-1498243691581-b145c3f54a5a?w=600&h=400&fit=crop',
        },
        {
            id: 6,
            category: 'kegiatan',
            title: 'Seminar Nasional',
            image: 'https://images.unsplash.com/photo-1505373877841-8d25f7d46678?w=600&h=400&fit=crop',
        },
        {
            id: 7,
            category: 'fasilitas',
            title: 'Laboratorium Komputer',
            image: 'https://images.unsplash.com/photo-1606761568499-6d2451b23c66?w=600&h=400&fit=crop',
        },
        {
            id: 8,
            category: 'wisuda',
            title: 'Prosesi Wisuda',
            image: 'https://images.unsplash.com/photo-1627556704290-2b1f5853ff78?w=600&h=400&fit=crop',
        },
        {
            id: 9,
            category: 'kampus',
            title: 'Auditorium Utama',
            image: 'https://images.unsplash.com/photo-1517457373958-b7bdd4587205?w=600&h=400&fit=crop',
        },
        {
            id: 10,
            category: 'kegiatan',
            title: 'Kegiatan Mahasiswa Baru',
            image: 'https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=600&h=400&fit=crop',
        },
        {
            id: 11,
            category: 'fasilitas',
            title: 'Fasilitas Olahraga',
            image: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=600&h=400&fit=crop',
        },
        {
            id: 12,
            category: 'kegiatan',
            title: 'Kompetisi Robotika',
            image: 'https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=600&h=400&fit=crop',
        },
    ];

    const filteredItems = activeFilter === 'semua'
        ? galleryItems
        : galleryItems.filter(item => item.category === activeFilter);

    return (
        <div className="galeri-page">
            {/* Hero Section */}
            <section className="galeri-hero">
                <div className="hero-overlay"></div>
                <div className="container">
                    <h1>Galeri</h1>
                    <p>Dokumentasi kegiatan dan fasilitas Universitas Nusantara</p>
                </div>
            </section>

            {/* Gallery Section */}
            <section className="galeri-section">
                <div className="container">
                    {/* Filter Buttons */}
                    <div className="galeri-filter">
                        {categories.map((cat) => (
                            <button
                                key={cat.id}
                                className={`filter-btn ${activeFilter === cat.id ? 'active' : ''}`}
                                onClick={() => setActiveFilter(cat.id)}
                            >
                                {cat.name}
                            </button>
                        ))}
                    </div>

                    {/* Gallery Grid */}
                    <div className="galeri-grid">
                        {filteredItems.map((item) => (
                            <div key={item.id} className="galeri-item">
                                <div className="galeri-image">
                                    <img src={item.image} alt={item.title} loading="lazy" />
                                    <div className="galeri-overlay">
                                        <span className="galeri-category">{item.category}</span>
                                        <h3 className="galeri-title">{item.title}</h3>
                                        <button className="galeri-view">
                                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                                <circle cx="11" cy="11" r="8" />
                                                <path d="M21 21l-4.35-4.35" />
                                                <path d="M11 8v6M8 11h6" />
                                            </svg>
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Load More Button */}
                    <div className="galeri-action">
                        <button className="btn btn-primary">
                            Muat Lebih Banyak
                            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <path d="M12 5v14M5 12l7 7 7-7" />
                            </svg>
                        </button>
                    </div>
                </div>
            </section>

            {/* Video Section */}
            <section className="video-section">
                <div className="container">
                    <div className="section-title">
                        <h2>Video Profil</h2>
                        <p className="section-subtitle">Kenali lebih dekat Universitas Nusantara melalui video</p>
                    </div>
                    <div className="video-grid">
                        <div className="video-card main-video">
                            <div className="video-thumbnail">
                                <img
                                    src="https://images.unsplash.com/photo-1541339907198-e08756dedf3f?w=800&h=450&fit=crop"
                                    alt="Video Profil Universitas"
                                />
                                <div className="play-button">
                                    <svg viewBox="0 0 24 24" fill="currentColor">
                                        <path d="M8 5v14l11-7z" />
                                    </svg>
                                </div>
                            </div>
                            <div className="video-info">
                                <h3>Profil Universitas Nusantara 2026</h3>
                                <p>Video lengkap tentang sejarah, visi misi, dan keunggulan kampus kami</p>
                            </div>
                        </div>
                        <div className="video-list">
                            <div className="video-card small">
                                <div className="video-thumbnail">
                                    <img
                                        src="https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=400&h=225&fit=crop"
                                        alt="Wisuda"
                                    />
                                    <div className="play-button small">
                                        <svg viewBox="0 0 24 24" fill="currentColor">
                                            <path d="M8 5v14l11-7z" />
                                        </svg>
                                    </div>
                                </div>
                                <div className="video-info">
                                    <h4>Highlight Wisuda 2026</h4>
                                    <span>5:30</span>
                                </div>
                            </div>
                            <div className="video-card small">
                                <div className="video-thumbnail">
                                    <img
                                        src="https://images.unsplash.com/photo-1517457373958-b7bdd4587205?w=400&h=225&fit=crop"
                                        alt="Campus Tour"
                                    />
                                    <div className="play-button small">
                                        <svg viewBox="0 0 24 24" fill="currentColor">
                                            <path d="M8 5v14l11-7z" />
                                        </svg>
                                    </div>
                                </div>
                                <div className="video-info">
                                    <h4>Campus Tour Virtual</h4>
                                    <span>8:45</span>
                                </div>
                            </div>
                            <div className="video-card small">
                                <div className="video-thumbnail">
                                    <img
                                        src="https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=400&h=225&fit=crop"
                                        alt="Dies Natalis"
                                    />
                                    <div className="play-button small">
                                        <svg viewBox="0 0 24 24" fill="currentColor">
                                            <path d="M8 5v14l11-7z" />
                                        </svg>
                                    </div>
                                </div>
                                <div className="video-info">
                                    <h4>Dies Natalis ke-38</h4>
                                    <span>12:20</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Galeri;
