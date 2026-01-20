import { useState } from 'react';
import './KontakPage.css';

const KontakPage = () => {
    const [formData, setFormData] = useState({
        nama: '',
        email: '',
        subjek: '',
        pesan: '',
    });

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        console.log('Form submitted:', formData);
        // Handle form submission
        alert('Pesan Anda telah terkirim! Kami akan menghubungi Anda segera.');
        setFormData({ nama: '', email: '', subjek: '', pesan: '' });
    };

    const contactInfo = [
        {
            icon: (
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
                </svg>
            ),
            title: 'Alamat',
            lines: [
                'Jl. Pendidikan No. 123',
                'Kelurahan Akademik, Kecamatan Ilmu',
                'Kota Nusantara, 12345',
            ],
        },
        {
            icon: (
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z" />
                </svg>
            ),
            title: 'Telepon',
            lines: [
                '(021) 1234-5678',
                '(021) 8765-4321',
                'Fax: (021) 1234-5679',
            ],
        },
        {
            icon: (
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" />
                </svg>
            ),
            title: 'Email',
            lines: [
                'info@universitas-nusantara.ac.id',
                'admisi@universitas-nusantara.ac.id',
                'akademik@universitas-nusantara.ac.id',
            ],
        },
        {
            icon: (
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
            ),
            title: 'Jam Operasional',
            lines: [
                'Senin - Jumat: 08.00 - 16.00 WIB',
                'Sabtu: 08.00 - 12.00 WIB',
                'Minggu & Hari Libur: Tutup',
            ],
        },
    ];

    const departments = [
        { name: 'Bagian Akademik', phone: 'Ext. 101', email: 'akademik@univ.ac.id' },
        { name: 'Bagian Keuangan', phone: 'Ext. 102', email: 'keuangan@univ.ac.id' },
        { name: 'Bagian Kemahasiswaan', phone: 'Ext. 103', email: 'kemahasiswaan@univ.ac.id' },
        { name: 'Bagian PMB', phone: 'Ext. 104', email: 'pmb@univ.ac.id' },
        { name: 'Bagian Kerjasama', phone: 'Ext. 105', email: 'kerjasama@univ.ac.id' },
        { name: 'Humas & Protokol', phone: 'Ext. 106', email: 'humas@univ.ac.id' },
    ];

    return (
        <div className="kontak-page">
            {/* Hero Section */}
            <section className="kontak-hero">
                <div className="hero-overlay"></div>
                <div className="container">
                    <h1>Hubungi Kami</h1>
                    <p>Kami siap membantu menjawab pertanyaan Anda</p>
                </div>
            </section>

            {/* Contact Info Section */}
            <section className="contact-info-section">
                <div className="container">
                    <div className="contact-info-grid">
                        {contactInfo.map((info, index) => (
                            <div key={index} className="contact-info-card">
                                <div className="info-icon">{info.icon}</div>
                                <h3>{info.title}</h3>
                                <div className="info-lines">
                                    {info.lines.map((line, idx) => (
                                        <p key={idx}>{line}</p>
                                    ))}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Form & Map Section */}
            <section className="form-map-section">
                <div className="container">
                    <div className="form-map-grid">
                        {/* Contact Form */}
                        <div className="contact-form-wrapper">
                            <h2>Kirim Pesan</h2>
                            <p>Isi formulir di bawah untuk mengirim pesan kepada kami</p>
                            <form className="contact-form" onSubmit={handleSubmit}>
                                <div className="form-group">
                                    <label htmlFor="nama">Nama Lengkap</label>
                                    <input
                                        type="text"
                                        id="nama"
                                        name="nama"
                                        value={formData.nama}
                                        onChange={handleChange}
                                        placeholder="Masukkan nama lengkap"
                                        required
                                    />
                                </div>
                                <div className="form-group">
                                    <label htmlFor="email">Email</label>
                                    <input
                                        type="email"
                                        id="email"
                                        name="email"
                                        value={formData.email}
                                        onChange={handleChange}
                                        placeholder="Masukkan alamat email"
                                        required
                                    />
                                </div>
                                <div className="form-group">
                                    <label htmlFor="subjek">Subjek</label>
                                    <select
                                        id="subjek"
                                        name="subjek"
                                        value={formData.subjek}
                                        onChange={handleChange}
                                        required
                                    >
                                        <option value="">Pilih subjek</option>
                                        <option value="informasi">Informasi Umum</option>
                                        <option value="pendaftaran">Pendaftaran Mahasiswa Baru</option>
                                        <option value="akademik">Pertanyaan Akademik</option>
                                        <option value="kerjasama">Kerjasama</option>
                                        <option value="lainnya">Lainnya</option>
                                    </select>
                                </div>
                                <div className="form-group">
                                    <label htmlFor="pesan">Pesan</label>
                                    <textarea
                                        id="pesan"
                                        name="pesan"
                                        value={formData.pesan}
                                        onChange={handleChange}
                                        placeholder="Tulis pesan Anda"
                                        rows="5"
                                        required
                                    ></textarea>
                                </div>
                                <button type="submit" className="btn btn-primary btn-lg">
                                    Kirim Pesan
                                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                        <path d="M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z" />
                                    </svg>
                                </button>
                            </form>
                        </div>

                        {/* Map */}
                        <div className="map-wrapper">
                            <h2>Lokasi Kami</h2>
                            <p>Temukan kami di peta</p>
                            <div className="map-container">
                                <div className="map-placeholder">
                                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M9 6.75V15m6-6v8.25m.503 3.498l4.875-2.437c.381-.19.622-.58.622-1.006V4.82c0-.836-.88-1.38-1.628-1.006l-3.869 1.934c-.317.159-.69.159-1.006 0L9.503 3.252a1.125 1.125 0 00-1.006 0L3.622 5.689C3.24 5.88 3 6.27 3 6.695V19.18c0 .836.88 1.38 1.628 1.006l3.869-1.934c.317-.159.69-.159 1.006 0l4.994 2.497c.317.158.69.158 1.006 0z" />
                                    </svg>
                                    <span>Peta Lokasi Kampus</span>
                                    <p>Universitas Nusantara</p>
                                    <a href="https://maps.google.com" target="_blank" rel="noopener noreferrer" className="btn btn-primary">
                                        Buka di Google Maps
                                    </a>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Departments Section */}
            <section className="departments-section">
                <div className="container">
                    <div className="section-title">
                        <h2>Kontak Departemen</h2>
                        <p className="section-subtitle">Hubungi langsung departemen yang Anda butuhkan</p>
                    </div>
                    <div className="departments-grid">
                        {departments.map((dept, index) => (
                            <div key={index} className="department-card">
                                <h4>{dept.name}</h4>
                                <div className="dept-contact">
                                    <span className="dept-phone">
                                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                            <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72 12.84 12.84 0 00.7 2.81 2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45 12.84 12.84 0 002.81.7A2 2 0 0122 16.92z" />
                                        </svg>
                                        {dept.phone}
                                    </span>
                                    <span className="dept-email">
                                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                            <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                                            <polyline points="22,6 12,13 2,6" />
                                        </svg>
                                        {dept.email}
                                    </span>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* FAQ Section */}
            <section className="faq-section">
                <div className="container">
                    <div className="section-title">
                        <h2>Pertanyaan Umum</h2>
                        <p className="section-subtitle">Jawaban untuk pertanyaan yang sering diajukan</p>
                    </div>
                    <div className="faq-grid">
                        <div className="faq-item">
                            <h4>Bagaimana cara mendaftar sebagai mahasiswa baru?</h4>
                            <p>Anda dapat mendaftar melalui portal PMB online kami atau datang langsung ke kampus dengan membawa dokumen yang diperlukan.</p>
                        </div>
                        <div className="faq-item">
                            <h4>Apakah tersedia beasiswa?</h4>
                            <p>Ya, kami menyediakan berbagai jenis beasiswa meliputi beasiswa prestasi, beasiswa ekonomi, dan beasiswa khusus lainnya.</p>
                        </div>
                        <div className="faq-item">
                            <h4>Bagaimana cara mengakses sistem akademik online?</h4>
                            <p>Sistem akademik dapat diakses melalui portal mahasiswa menggunakan NIM dan password yang diberikan saat registrasi.</p>
                        </div>
                        <div className="faq-item">
                            <h4>Apakah tersedia program pertukaran pelajar?</h4>
                            <p>Ya, kami memiliki program pertukaran mahasiswa dengan berbagai universitas mitra di dalam dan luar negeri.</p>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default KontakPage;
