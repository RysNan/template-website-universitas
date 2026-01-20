import './Profil.css';

const Profil = () => {
    const visiMisi = {
        visi: "Menjadi universitas terkemuka yang menghasilkan lulusan berkarakter, kompeten, dan berdaya saing global dalam bidang ilmu pengetahuan, teknologi, dan seni.",
        misi: [
            "Menyelenggarakan pendidikan tinggi berkualitas yang menghasilkan lulusan berkarakter dan kompeten",
            "Mengembangkan penelitian inovatif yang berkontribusi pada kemajuan ilmu pengetahuan dan teknologi",
            "Melaksanakan pengabdian kepada masyarakat yang berkelanjutan dan berdampak positif",
            "Membangun kerjasama strategis dengan institusi nasional dan internasional",
            "Menciptakan lingkungan akademik yang kondusif dan inklusif",
        ],
    };

    const sejarah = {
        year: "1985",
        title: "Didirikan pada tahun 1985",
        content: "Universitas Nusantara didirikan dengan tekad untuk menjadi pusat pendidikan tinggi yang unggul. Bermula dari 3 fakultas dengan 500 mahasiswa, kini telah berkembang menjadi universitas komprehensif dengan lebih dari 15.000 mahasiswa aktif.",
    };

    const values = [
        {
            icon: (
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M4.26 10.147a60.436 60.436 0 00-.491 6.347A48.627 48.627 0 0112 20.904a48.627 48.627 0 018.232-4.41 60.46 60.46 0 00-.491-6.347m-15.482 0a50.57 50.57 0 00-2.658-.813A59.905 59.905 0 0112 3.493a59.902 59.902 0 0110.399 5.84c-.896.248-1.783.52-2.658.814m-15.482 0A50.697 50.697 0 0112 13.489a50.702 50.702 0 017.74-3.342M6.75 15a.75.75 0 100-1.5.75.75 0 000 1.5zm0 0v-3.675A55.378 55.378 0 0112 8.443m-7.007 11.55A5.981 5.981 0 006.75 15.75v-1.5" />
                </svg>
            ),
            title: "Integritas",
            description: "Menjunjung tinggi kejujuran dan etika dalam setiap aspek akademik dan profesional.",
        },
        {
            icon: (
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09zM18.259 8.715L18 9.75l-.259-1.035a3.375 3.375 0 00-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 002.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 002.456 2.456L21.75 6l-1.035.259a3.375 3.375 0 00-2.456 2.456zM16.894 20.567L16.5 21.75l-.394-1.183a2.25 2.25 0 00-1.423-1.423L13.5 18.75l1.183-.394a2.25 2.25 0 001.423-1.423l.394-1.183.394 1.183a2.25 2.25 0 001.423 1.423l1.183.394-1.183.394a2.25 2.25 0 00-1.423 1.423z" />
                </svg>
            ),
            title: "Inovasi",
            description: "Mendorong kreativitas dan pemikiran baru untuk kemajuan ilmu pengetahuan.",
        },
        {
            icon: (
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M18 18.72a9.094 9.094 0 003.741-.479 3 3 0 00-4.682-2.72m.94 3.198l.001.031c0 .225-.012.447-.037.666A11.944 11.944 0 0112 21c-2.17 0-4.207-.576-5.963-1.584A6.062 6.062 0 016 18.719m12 0a5.971 5.971 0 00-.941-3.197m0 0A5.995 5.995 0 0012 12.75a5.995 5.995 0 00-5.058 2.772m0 0a3 3 0 00-4.681 2.72 8.986 8.986 0 003.74.477m.94-3.197a5.971 5.971 0 00-.94 3.197M15 6.75a3 3 0 11-6 0 3 3 0 016 0zm6 3a2.25 2.25 0 11-4.5 0 2.25 2.25 0 014.5 0zm-13.5 0a2.25 2.25 0 11-4.5 0 2.25 2.25 0 014.5 0z" />
                </svg>
            ),
            title: "Kolaborasi",
            description: "Membangun kerjasama yang kuat antar civitas akademika dan mitra eksternal.",
        },
        {
            icon: (
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 21a9.004 9.004 0 008.716-6.747M12 21a9.004 9.004 0 01-8.716-6.747M12 21c2.485 0 4.5-4.03 4.5-9S14.485 3 12 3m0 18c-2.485 0-4.5-4.03-4.5-9S9.515 3 12 3m0 0a8.997 8.997 0 017.843 4.582M12 3a8.997 8.997 0 00-7.843 4.582m15.686 0A11.953 11.953 0 0112 10.5c-2.998 0-5.74-1.1-7.843-2.918m15.686 0A8.959 8.959 0 0121 12c0 .778-.099 1.533-.284 2.253m0 0A17.919 17.919 0 0112 16.5c-3.162 0-6.133-.815-8.716-2.247m0 0A9.015 9.015 0 013 12c0-1.605.42-3.113 1.157-4.418" />
                </svg>
            ),
            title: "Keberagaman",
            description: "Menghargai perbedaan dan menciptakan lingkungan yang inklusif bagi semua.",
        },
    ];

    const pimpinan = [
        {
            name: "Prof. Dr. Ahmad Wijaya, M.Sc.",
            position: "Rektor",
            image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=300&h=300&fit=crop&crop=face",
        },
        {
            name: "Prof. Dr. Siti Rahayu, M.A.",
            position: "Wakil Rektor I - Akademik",
            image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=300&h=300&fit=crop&crop=face",
        },
        {
            name: "Dr. Budi Santoso, M.M.",
            position: "Wakil Rektor II - Keuangan",
            image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&h=300&fit=crop&crop=face",
        },
        {
            name: "Dr. Maya Kusuma, M.Pd.",
            position: "Wakil Rektor III - Kemahasiswaan",
            image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=300&h=300&fit=crop&crop=face",
        },
    ];

    return (
        <div className="profil-page">
            {/* Hero Section */}
            <section className="profil-hero">
                <div className="hero-overlay"></div>
                <div className="container">
                    <h1>Profil Universitas</h1>
                    <p>Mengenal lebih dekat Universitas Nusantara</p>
                </div>
            </section>

            {/* Sejarah Section */}
            <section className="sejarah-section">
                <div className="container">
                    <div className="sejarah-content">
                        <div className="sejarah-badge">{sejarah.year}</div>
                        <h2>{sejarah.title}</h2>
                        <p>{sejarah.content}</p>
                        <div className="sejarah-stats">
                            <div className="stat">
                                <span className="stat-number">38+</span>
                                <span className="stat-label">Tahun Pengalaman</span>
                            </div>
                            <div className="stat">
                                <span className="stat-number">50K+</span>
                                <span className="stat-label">Alumni</span>
                            </div>
                            <div className="stat">
                                <span className="stat-number">A</span>
                                <span className="stat-label">Akreditasi</span>
                            </div>
                        </div>
                    </div>
                    <div className="sejarah-image">
                        <img
                            src="https://images.unsplash.com/photo-1562774053-701939374585?w=600&h=400&fit=crop"
                            alt="Kampus Universitas Nusantara"
                        />
                    </div>
                </div>
            </section>

            {/* Visi Misi Section */}
            <section className="visi-misi-section">
                <div className="container">
                    <div className="section-title">
                        <h2>Visi & Misi</h2>
                    </div>
                    <div className="visi-misi-grid">
                        <div className="visi-card">
                            <div className="card-icon">
                                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M2.036 12.322a1.012 1.012 0 010-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178z" />
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                                </svg>
                            </div>
                            <h3>Visi</h3>
                            <p>{visiMisi.visi}</p>
                        </div>
                        <div className="misi-card">
                            <div className="card-icon">
                                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75z" />
                                </svg>
                            </div>
                            <h3>Misi</h3>
                            <ul className="misi-list">
                                {visiMisi.misi.map((item, index) => (
                                    <li key={index}>
                                        <span className="misi-number">{index + 1}</span>
                                        <span>{item}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>
                </div>
            </section>

            {/* Values Section */}
            <section className="values-section">
                <div className="container">
                    <div className="section-title">
                        <h2>Nilai-Nilai Kami</h2>
                    </div>
                    <div className="values-grid">
                        {values.map((value, index) => (
                            <div key={index} className="value-card">
                                <div className="value-icon">{value.icon}</div>
                                <h3>{value.title}</h3>
                                <p>{value.description}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Pimpinan Section */}
            <section className="pimpinan-section">
                <div className="container">
                    <div className="section-title">
                        <h2>Pimpinan Universitas</h2>
                    </div>
                    <div className="pimpinan-grid">
                        {pimpinan.map((person, index) => (
                            <div key={index} className="pimpinan-card">
                                <div className="pimpinan-image">
                                    <img src={person.image} alt={person.name} />
                                </div>
                                <div className="pimpinan-info">
                                    <h4>{person.name}</h4>
                                    <p>{person.position}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Profil;
