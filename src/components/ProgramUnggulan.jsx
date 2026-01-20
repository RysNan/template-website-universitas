import './ProgramUnggulan.css';

const ProgramUnggulan = () => {
    const programs = [
        {
            id: 1,
            icon: (
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <path d="M12 14l9-5-9-5-9 5 9 5z" />
                    <path d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z" />
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 14l9-5-9-5-9 5 9 5zm0 0l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14zm-4 6v-7.5l4-2.222" />
                </svg>
            ),
            title: 'Program Sarjana (S1)',
            description: 'Lebih dari 20 program studi terakreditasi dengan kurikulum berbasis industri dan kompetensi global.',
            features: ['Akreditasi Unggul', 'Kurikulum MBKM', 'Magang Industri'],
        },
        {
            id: 2,
            icon: (
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9.75 3.104v5.714a2.25 2.25 0 01-.659 1.591L5 14.5M9.75 3.104c-.251.023-.501.05-.75.082m.75-.082a24.301 24.301 0 014.5 0m0 0v5.714c0 .597.237 1.17.659 1.591L19.8 15.3M14.25 3.104c.251.023.501.05.75.082M19.8 15.3l-1.57.393A9.065 9.065 0 0112 15a9.065 9.065 0 00-6.23.693L5 15.5m14.8-.2l-.893.892a6.001 6.001 0 01-7.814 0L5 15.5m0 0v.5a2.25 2.25 0 002.25 2.25h9.5A2.25 2.25 0 0019 16v-.5" />
                </svg>
            ),
            title: 'Riset & Inovasi',
            description: 'Pusat penelitian dan pengembangan dengan fasilitas modern untuk mendukung inovasi dan publikasi ilmiah.',
            features: ['Laboratorium Modern', 'Publikasi Internasional', 'Kolaborasi Industri'],
        },
        {
            id: 3,
            icon: (
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 21a9.004 9.004 0 008.716-6.747M12 21a9.004 9.004 0 01-8.716-6.747M12 21c2.485 0 4.5-4.03 4.5-9S14.485 3 12 3m0 18c-2.485 0-4.5-4.03-4.5-9S9.515 3 12 3m0 0a8.997 8.997 0 017.843 4.582M12 3a8.997 8.997 0 00-7.843 4.582m15.686 0A11.953 11.953 0 0112 10.5c-2.998 0-5.74-1.1-7.843-2.918m15.686 0A8.959 8.959 0 0121 12c0 .778-.099 1.533-.284 2.253m0 0A17.919 17.919 0 0112 16.5c-3.162 0-6.133-.815-8.716-2.247m0 0A9.015 9.015 0 013 12c0-1.605.42-3.113 1.157-4.418" />
                </svg>
            ),
            title: 'Kerjasama Internasional',
            description: 'Program pertukaran mahasiswa dan kerjasama dengan universitas terkemuka di berbagai negara.',
            features: ['Student Exchange', 'Double Degree', 'Joint Research'],
        },
        {
            id: 4,
            icon: (
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M20.25 14.15v4.25c0 1.094-.787 2.036-1.872 2.18-2.087.277-4.216.42-6.378.42s-4.291-.143-6.378-.42c-1.085-.144-1.872-1.086-1.872-2.18v-4.25m16.5 0a2.18 2.18 0 00.75-1.661V8.706c0-1.081-.768-2.015-1.837-2.175a48.114 48.114 0 00-3.413-.387m4.5 8.006c-.194.165-.42.295-.673.38A23.978 23.978 0 0112 15.75c-2.648 0-5.195-.429-7.577-1.22a2.016 2.016 0 01-.673-.38m0 0A2.18 2.18 0 013 12.489V8.706c0-1.081.768-2.015 1.837-2.175a48.111 48.111 0 013.413-.387m7.5 0V5.25A2.25 2.25 0 0013.5 3h-3a2.25 2.25 0 00-2.25 2.25v.894m7.5 0a48.667 48.667 0 00-7.5 0M12 12.75h.008v.008H12v-.008z" />
                </svg>
            ),
            title: 'Karir & Alumni',
            description: 'Jaringan alumni yang luas dan career center yang membantu mahasiswa mempersiapkan karir profesional.',
            features: ['Career Center', 'Job Fair', 'Mentoring Alumni'],
        },
    ];

    return (
        <section id="program" className="program-section">
            <div className="container">
                <div className="section-title">
                    <h2>Program Unggulan</h2>
                    <p className="section-subtitle">Berbagai program akademik dan non-akademik untuk mengembangkan potensi mahasiswa</p>
                </div>

                <div className="program-grid">
                    {programs.map((program) => (
                        <div key={program.id} className="program-card">
                            <div className="program-icon">
                                {program.icon}
                            </div>
                            <h3 className="program-title">{program.title}</h3>
                            <p className="program-description">{program.description}</p>
                            <ul className="program-features">
                                {program.features.map((feature, index) => (
                                    <li key={index} className="feature-item">
                                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                            <polyline points="20 6 9 17 4 12" />
                                        </svg>
                                        {feature}
                                    </li>
                                ))}
                            </ul>
                            <a href="#" className="program-link">
                                Pelajari Lebih Lanjut
                                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                    <path d="M5 12h14M12 5l7 7-7 7" />
                                </svg>
                            </a>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default ProgramUnggulan;
