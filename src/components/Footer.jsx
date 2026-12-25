import React from 'react';
import { Link } from 'react-router-dom';

const WA_LINK =
  'https://wa.me/6285144914866?text=Halo%20ARRIVAR%20Indonesia,%20saya%20ingin%20berdiskusi%20mengenai%20solusi%20digital%20untuk%20bisnis%20saya.';

export default function Footer() {
  return (
    <footer>
      <div className="footer-inner">
        <div className="footer-top">
          <div className="footer-brand">
            <div className="footer-brand-name">ARRIVAR<span>.id</span></div>
            <p>
              Solusi untuk ekosistem digital bisnis Anda — pembuatan website &amp; aplikasi, sistem operasional &amp; HR siap pakai, serta dukungan pertumbuhan usaha.
            </p>
            <div className="footer-socials">
              <a href="https://www.linkedin.com/company/arrivar-id" target="_blank" rel="noopener noreferrer" className="social-link" aria-label="LinkedIn ARRIVAR">in</a>
              <a href="https://www.instagram.com/arrivar.id" target="_blank" rel="noopener noreferrer" className="social-link" aria-label="Instagram ARRIVAR">ig</a>
              <a href="https://www.threads.com/@arrivar.id" target="_blank" rel="noopener noreferrer" className="social-link" aria-label="Threads ARRIVAR">tr</a>
            </div>
          </div>

          <div className="footer-col">
            <h4>Layanan &amp; Ekosistem</h4>
            <ul>
              <li><Link to="/">Beranda</Link></li>
              <li><Link to="/services">Layanan Jasa</Link></li>
              <li><a href="https://www.investguard.id" target="_blank" rel="noopener noreferrer">InvestGuard App</a></li>
            </ul>
          </div>

          <div className="footer-col">
            <h4>Perusahaan</h4>
            <ul>
              <li><Link to="/about">Tentang Kami</Link></li>
              <li><Link to="/privacy">Kebijakan Privasi</Link></li>
              <li><Link to="/legal">Syarat &amp; Ketentuan</Link></li>
              <li><Link to="/career">Karir</Link></li>
            </ul>
          </div>

          <div className="footer-col">
            <h4>Kontak</h4>
            <ul>
              <li><a href="mailto:admin@arrivar.id">admin@arrivar.id</a></li>
              <li><a href="#kontak">Jakarta, Indonesia</a></li>
              <li><a href="https://www.arrivar.id">PT ARRIVAR INDONESIA</a></li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <p>© 2026 <span>PT ARRIVAR INDONESIA</span>. All rights reserved.</p>
          <p>Solusi Ekosistem Digital — <span>Web &amp; App · Sistem Operasional · Dukungan Bisnis</span></p>
        </div>
      </div>
    </footer>
  );
}