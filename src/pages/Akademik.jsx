import './Akademik.css';

const Akademik = () => {
    const fakultas = [
        {
            name: "Fakultas Teknik",
            icon: "⚙️",
            programs: [
                "Teknik Informatika",
                "Teknik Sipil",
                "Teknik Elektro",
                "Teknik Mesin",
                "Teknik Industri",
            ],
            akreditasi: "A",
        },
        {
            name: "Fakultas Ekonomi & Bisnis",
            icon: "📊",
            programs: [
                "Manajemen",
                "Akuntansi",
                "Ekonomi Pembangunan",
                "Bisnis Digital",
            ],
            akreditasi: "A",
        },
        {
            name: "Fakultas Ilmu Sosial & Politik",
            icon: "🏛️",
            programs: [
                "Ilmu Komunikasi",
                "Ilmu Politik",
                "Hubungan Internasional",
                "Administrasi Publik",
            ],
            akreditasi: "A",
        },
        {
            name: "Fakultas Hukum",
            icon: "⚖️",
            programs: [
                "Ilmu Hukum",
                "Hukum Bisnis",
            ],
            akreditasi: "A",
        },
        {
            name: "Fakultas Kedokteran",
            icon: "🏥",
            programs: [
                "Pendidikan Dokter",
                "Keperawatan",
                "Farmasi",
                "Kesehatan Masyarakat",
            ],
            akreditasi: "A",
        },
        {
            name: "Fakultas Seni & Desain",
            icon: "🎨",
            programs: [
                "Desain Komunikasi Visual",
                "Desain Interior",
                "Desain Produk",
                "Seni Rupa",
            ],
            akreditasi: "B",
        },
    ];

    const kalenderAkademik = [
        {
            periode: "Semester Ganjil 2025/2026",
            events: [
                { date: "1 Sep 2025", event: "Awal Perkuliahan Semester Ganjil" },
                { date: "1 - 15 Okt 2025", event: "Ujian Tengah Semester (UTS)" },
                { date: "15 - 30 Des 2025", event: "Ujian Akhir Semester (UAS)" },
                { date: "1 Jan 2026", event: "Libur Semester" },
            ],
        },
        {
            periode: "Semester Genap 2025/2026",
            events: [
                { date: "1 Feb 2026", event: "Awal Perkuliahan Semester Genap" },
                { date: "1 - 15 Apr 2026", event: "Ujian Tengah Semester (UTS)" },
                { date: "15 - 30 Jun 2026", event: "Ujian Akhir Semester (UAS)" },
                { date: "1 Jul 2026", event: "Libur Semester" },
            ],
        },
    ];

    const fasilitas = [
        {
            name: "Perpustakaan Digital",
            description: "Koleksi lebih dari 100.000 buku dan jurnal elektronik",
            icon: (
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.042A8.967 8.967 0 006 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 016 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 016-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0018 18a8.967 8.967 0 00-6 2.292m0-14.25v14.25" />
                </svg>
            ),
        },
        {
            name: "Laboratorium Riset",
            description: "Laboratorium modern untuk penelitian dan praktikum",
            icon: (
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9.75 3.104v5.714a2.25 2.25 0 01-.659 1.591L5 14.5M9.75 3.104c-.251.023-.501.05-.75.082m.75-.082a24.301 24.301 0 014.5 0m0 0v5.714c0 .597.237 1.17.659 1.591L19.8 15.3M14.25 3.104c.251.023.501.05.75.082M19.8 15.3l-1.57.393A9.065 9.065 0 0112 15a9.065 9.065 0 00-6.23.693L5 15.5m14.8-.2l-.893.892a6.001 6.001 0 01-7.814 0L5 15.5m0 0v.5a2.25 2.25 0 002.25 2.25h9.5A2.25 2.25 0 0019 16v-.5" />
                </svg>
            ),
        },
        {
            name: "E-Learning Platform",
            description: "Platform pembelajaran online terintegrasi",
            icon: (
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 17.25v1.007a3 3 0 01-.879 2.122L7.5 21h9l-.621-.621A3 3 0 0115 18.257V17.25m6-12V15a2.25 2.25 0 01-2.25 2.25H5.25A2.25 2.25 0 013 15V5.25m18 0A2.25 2.25 0 0018.75 3H5.25A2.25 2.25 0 003 5.25m18 0V12a2.25 2.25 0 01-2.25 2.25H5.25A2.25 2.25 0 013 12V5.25" />
                </svg>
            ),
        },
        {
            name: "Pusat Karir",
            description: "Bimbingan karir dan koneksi dengan industri",
            icon: (
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M20.25 14.15v4.25c0 1.094-.787 2.036-1.872 2.18-2.087.277-4.216.42-6.378.42s-4.291-.143-6.378-.42c-1.085-.144-1.872-1.086-1.872-2.18v-4.25m16.5 0a2.18 2.18 0 00.75-1.661V8.706c0-1.081-.768-2.015-1.837-2.175a48.114 48.114 0 00-3.413-.387m4.5 8.006c-.194.165-.42.295-.673.38A23.978 23.978 0 0112 15.75c-2.648 0-5.195-.429-7.577-1.22a2.016 2.016 0 01-.673-.38m0 0A2.18 2.18 0 013 12.489V8.706c0-1.081.768-2.015 1.837-2.175a48.111 48.111 0 013.413-.387m7.5 0V5.25A2.25 2.25 0 0013.5 3h-3a2.25 2.25 0 00-2.25 2.25v.894m7.5 0a48.667 48.667 0 00-7.5 0M12 12.75h.008v.008H12v-.008z" />
                </svg>
            ),
        },
    ];

    return (
        <div className="akademik-page">
            {/* Hero Section */}
            <section className="akademik-hero">
                <div className="hero-overlay"></div>
                <div className="container">
                    <h1>Program Akademik</h1>
                    <p>Temukan program studi yang sesuai dengan minat dan bakatmu</p>
                </div>
            </section>

            {/* Fakultas Section */}
            <section className="fakultas-section">
                <div className="container">
                    <div className="section-title">
                        <h2>Fakultas & Program Studi</h2>
                        <p className="section-subtitle">6 Fakultas dengan lebih dari 25 Program Studi Terakreditasi</p>
                    </div>
                    <div className="fakultas-grid">
                        {fakultas.map((fak, index) => (
                            <div key={index} className="fakultas-card">
                                <div className="fakultas-header">
                                    <span className="fakultas-icon">{fak.icon}</span>
                                    <div className="fakultas-title">
                                        <h3>{fak.name}</h3>
                                        <span className="akreditasi-badge">Akreditasi {fak.akreditasi}</span>
                                    </div>
                                </div>
                                <ul className="program-list">
                                    {fak.programs.map((program, idx) => (
                                        <li key={idx}>
                                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                                <polyline points="20 6 9 17 4 12" />
                                            </svg>
                                            {program}
                                        </li>
                                    ))}
                                </ul>
                                <a href="#" className="fakultas-link">
                                    Lihat Detail
                                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                        <path d="M5 12h14M12 5l7 7-7 7" />
                                    </svg>
                                </a>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Kalender Akademik */}
            <section className="kalender-section">
                <div className="container">
                    <div className="section-title">
                        <h2>Kalender Akademik</h2>
                        <p className="section-subtitle">Jadwal penting tahun akademik 2025/2026</p>
                    </div>
                    <div className="kalender-grid">
                        {kalenderAkademik.map((semester, index) => (
                            <div key={index} className="kalender-card">
                                <h3 className="kalender-title">{semester.periode}</h3>
                                <div className="events-list">
                                    {semester.events.map((item, idx) => (
                                        <div key={idx} className="event-item">
                                            <span className="event-date">{item.date}</span>
                                            <span className="event-name">{item.event}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Fasilitas Section */}
            <section className="fasilitas-section">
                <div className="container">
                    <div className="section-title">
                        <h2>Fasilitas Akademik</h2>
                        <p className="section-subtitle">Fasilitas modern untuk mendukung kegiatan belajar mengajar</p>
                    </div>
                    <div className="fasilitas-grid">
                        {fasilitas.map((facility, index) => (
                            <div key={index} className="fasilitas-card">
                                <div className="fasilitas-icon">{facility.icon}</div>
                                <h3>{facility.name}</h3>
                                <p>{facility.description}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="akademik-cta">
                <div className="container">
                    <div className="cta-content">
                        <h2>Siap Bergabung dengan Kami?</h2>
                        <p>Daftarkan dirimu sekarang dan mulai perjalanan akademikmu bersama Universitas Nusantara</p>
                        <a href="/pmb" className="btn btn-accent btn-lg">
                            Daftar Sekarang
                            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <path d="M5 12h14M12 5l7 7-7 7" />
                            </svg>
                        </a>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Akademik;
