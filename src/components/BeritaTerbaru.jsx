import './BeritaTerbaru.css';

const BeritaTerbaru = () => {
    const newsItems = [
        {
            id: 1,
            image: 'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=400&h=250&fit=crop',
            category: 'Akademik',
            date: '15 Jan 2026',
            title: 'Pembukaan Program Studi Baru: Teknik Kecerdasan Buatan',
            description: 'Universitas Nusantara membuka program studi baru yang berfokus pada pengembangan AI dan machine learning.',
        },
        {
            id: 2,
            image: 'https://images.unsplash.com/photo-1541339907198-e08756dedf3f?w=400&h=250&fit=crop',
            category: 'Prestasi',
            date: '12 Jan 2026',
            title: 'Mahasiswa Raih Juara 1 Kompetisi Nasional Robotika',
            description: 'Tim robotika dari Fakultas Teknik berhasil meraih juara pertama dalam kompetisi robotika tingkat nasional.',
        },
        {
            id: 3,
            image: 'https://images.unsplash.com/photo-1562774053-701939374585?w=400&h=250&fit=crop',
            category: 'Kegiatan',
            date: '10 Jan 2026',
            title: 'Wisuda Periode Januari 2026: 2.500 Mahasiswa Diwisuda',
            description: 'Upacara wisuda periode Januari 2026 telah berlangsung dengan sukses, melepas 2.500 lulusan baru.',
        },
    ];

    return (
        <section id="berita" className="berita-section">
            <div className="container">
                <div className="section-title">
                    <h2>Berita Terbaru</h2>
                    <p className="section-subtitle">Ikuti perkembangan terkini dari Universitas Nusantara</p>
                </div>

                <div className="berita-grid">
                    {newsItems.map((news) => (
                        <article key={news.id} className="berita-card">
                            <div className="berita-image">
                                <img src={news.image} alt={news.title} loading="lazy" />
                                <span className="berita-category">{news.category}</span>
                            </div>
                            <div className="berita-content">
                                <span className="berita-date">
                                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                        <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
                                        <line x1="16" y1="2" x2="16" y2="6" />
                                        <line x1="8" y1="2" x2="8" y2="6" />
                                        <line x1="3" y1="10" x2="21" y2="10" />
                                    </svg>
                                    {news.date}
                                </span>
                                <h3 className="berita-title">{news.title}</h3>
                                <p className="berita-description">{news.description}</p>
                                <a href="#" className="berita-link">
                                    Baca Selengkapnya
                                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                        <path d="M5 12h14M12 5l7 7-7 7" />
                                    </svg>
                                </a>
                            </div>
                        </article>
                    ))}
                </div>

                <div className="berita-action">
                    <a href="#" className="btn btn-primary">
                        Lihat Semua Berita
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <path d="M5 12h14M12 5l7 7-7 7" />
                        </svg>
                    </a>
                </div>
            </div>
        </section>
    );
};

export default BeritaTerbaru;
