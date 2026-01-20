import './Hero.css';

const Hero = () => {
    return (
        <section id="home" className="hero">
            <div className="hero-background">
                <div className="hero-gradient"></div>
                <div className="hero-pattern"></div>
            </div>

            <div className="hero-content">
                <div className="hero-badge">
                    <span>🎓</span>
                    <span>Pendaftaran Mahasiswa Baru Dibuka!</span>
                </div>

                <h1 className="hero-title">
                    Universitas <span className="text-gradient">Nusantara</span>
                </h1>

                <p className="hero-tagline">
                    Membangun Generasi Unggul, Berkarakter, dan Berdaya Saing Global
                </p>

                <div className="hero-stats">
                    <div className="stat-item">
                        <span className="stat-number">25+</span>
                        <span className="stat-label">Program Studi</span>
                    </div>
                    <div className="stat-divider"></div>
                    <div className="stat-item">
                        <span className="stat-number">15K+</span>
                        <span className="stat-label">Mahasiswa Aktif</span>
                    </div>
                    <div className="stat-divider"></div>
                    <div className="stat-item">
                        <span className="stat-number">500+</span>
                        <span className="stat-label">Tenaga Pengajar</span>
                    </div>
                </div>

                <div className="hero-buttons">
                    <a href="#pmb" className="btn btn-accent btn-lg">
                        Daftar Sekarang
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <path d="M5 12h14M12 5l7 7-7 7" />
                        </svg>
                    </a>
                    <a href="#profil" className="btn btn-outline">
                        Pelajari Lebih Lanjut
                    </a>
                </div>
            </div>

            <div className="hero-scroll">
                <span>Scroll</span>
                <div className="scroll-indicator">
                    <div className="scroll-dot"></div>
                </div>
            </div>
        </section>
    );
};

export default Hero;
