import './Footer.css';

const Footer = () => {
    const footerLinks = {
        navigasi: [
            { name: 'Home', href: '#home' },
            { name: 'Profil', href: '#profil' },
            { name: 'Akademik', href: '#akademik' },
            { name: 'Galeri', href: '#galeri' },
            { name: 'Kontak', href: '#kontak' },
        ],
        akademik: [
            { name: 'Program Studi', href: '#' },
            { name: 'Kalender Akademik', href: '#' },
            { name: 'Pendaftaran', href: '#' },
            { name: 'E-Learning', href: '#' },
            { name: 'Perpustakaan', href: '#' },
        ],
        layanan: [
            { name: 'Kemahasiswaan', href: '#' },
            { name: 'Karir & Alumni', href: '#' },
            { name: 'Beasiswa', href: '#' },
            { name: 'Kerjasama', href: '#' },
            { name: 'Hubungi Kami', href: '#' },
        ],
    };

    const currentYear = new Date().getFullYear();

    return (
        <footer className="footer">
            <div className="footer-main">
                <div className="container">
                    <div className="footer-grid">
                        {/* University Info */}
                        <div className="footer-info">
                            <div className="footer-logo">
                                <div className="logo-icon">
                                    <svg viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
                                        <rect width="40" height="40" rx="8" fill="url(#footerLogoGradient)" />
                                        <path d="M20 8L28 14V26L20 32L12 26V14L20 8Z" fill="white" fillOpacity="0.9" />
                                        <path d="M20 14L24 17V23L20 26L16 23V17L20 14Z" fill="url(#footerLogoGradient)" />
                                        <defs>
                                            <linearGradient id="footerLogoGradient" x1="0" y1="0" x2="40" y2="40" gradientUnits="userSpaceOnUse">
                                                <stop stopColor="#2563eb" />
                                                <stop offset="1" stopColor="#1e40af" />
                                            </linearGradient>
                                        </defs>
                                    </svg>
                                </div>
                                <span className="logo-text">Universitas Nusantara</span>
                            </div>
                            <p className="footer-description">
                                Membangun generasi unggul, berkarakter, dan berdaya saing global melalui pendidikan berkualitas dan riset inovatif.
                            </p>
                            <div className="footer-contact">
                                <div className="contact-item">
                                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
                                    </svg>
                                    <span>Jl. Pendidikan No. 123, Kota Nusantara</span>
                                </div>
                                <div className="contact-item">
                                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" />
                                    </svg>
                                    <span>info@universitas-nusantara.ac.id</span>
                                </div>
                            </div>
                        </div>

                        {/* Navigation Links */}
                        <div className="footer-links">
                            <h4 className="footer-title">Navigasi</h4>
                            <ul className="link-list">
                                {footerLinks.navigasi.map((link, index) => (
                                    <li key={index}>
                                        <a href={link.href} className="footer-link">{link.name}</a>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        {/* Akademik Links */}
                        <div className="footer-links">
                            <h4 className="footer-title">Akademik</h4>
                            <ul className="link-list">
                                {footerLinks.akademik.map((link, index) => (
                                    <li key={index}>
                                        <a href={link.href} className="footer-link">{link.name}</a>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        {/* Layanan Links */}
                        <div className="footer-links">
                            <h4 className="footer-title">Layanan</h4>
                            <ul className="link-list">
                                {footerLinks.layanan.map((link, index) => (
                                    <li key={index}>
                                        <a href={link.href} className="footer-link">{link.name}</a>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>
                </div>
            </div>

            {/* Copyright */}
            <div className="footer-bottom">
                <div className="container">
                    <div className="bottom-content">
                        <p className="copyright">
                            © {currentYear} Universitas Nusantara. All rights reserved.
                        </p>
                        <div className="bottom-links">
                            <a href="#">Kebijakan Privasi</a>
                            <a href="#">Syarat & Ketentuan</a>
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
