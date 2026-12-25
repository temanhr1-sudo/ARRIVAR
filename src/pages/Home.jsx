import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import ScrollTop from '../components/ScrollTop';
import { BRAND_CSS } from '../styles/brand.css.js';
import HeroMotionShowcase from '../components/HeroMotionShowcase';

const WA_NUMBER = '6285144914866';

const buildWaLink = (message) =>
  `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(message)}`;

const css = `
  /* Container sejajar penuh dengan Hero & Navbar (bebas bentrok index.css) */
.home-container {
    width: 100%;
    max-width: 1920px;
    margin: 0 auto;
    padding: 0 4rem;
  }

  .section-title,
  .build-card h3,
  .edge-item h3 {
    font-family: var(--ff);
    letter-spacing: -0.02em;
  }

  /* HERO */
  .hero {
    position: relative; min-height: 100vh;
    display: flex; align-items: center; justify-content: center;
    overflow: hidden;
    background: linear-gradient(135deg, #0A2342 0%, #11325C 48%, #071932 100%);
    padding: 0;
  }
  .hero-bg {
    position: absolute; inset: 0;
    background:
      radial-gradient(ellipse 65% 60% at 76% 46%, rgba(212, 175, 55, 0.18) 0%, rgba(212, 175, 55, 0.04) 45%, transparent 72%),
      radial-gradient(ellipse 60% 55% at 18% 18%, rgba(46, 118, 198, 0.28) 0%, transparent 65%),
      radial-gradient(ellipse 50% 45% at 50% 95%, rgba(212, 175, 55, 0.08) 0%, transparent 60%);
  }
  .hero-pattern {
    position: absolute; inset: 0; opacity: .065;
    background-image:
      repeating-linear-gradient(0deg, transparent, transparent 59px, var(--gold) 59px, var(--gold) 60px),
      repeating-linear-gradient(90deg, transparent, transparent 59px, var(--gold) 59px, var(--gold) 60px);
  }
  .hero-mark {
    position: absolute; left: 50%; top: 50%;
    transform: translate(-50%, -50%);
    font-size: 50vw; font-weight: 900; color: var(--gold);
    opacity: .016; line-height: 1;
    user-select: none; pointer-events: none; font-family: var(--ff);
  }
  .hero-inner {
    position: relative; z-index: 2;
    max-width: 1520px; margin: 0 auto;
    padding: 6.5rem 4rem 3rem;
    width: 100%;
    display: grid; grid-template-columns: 1fr 1.05fr; gap: 4rem;
    align-items: center;
  }
  .hero-content {
    display: flex; flex-direction: column; align-items: flex-start; text-align: left;
  }
  .hero-eyebrow {
    display: inline-flex; align-items: center; gap: 0.55rem;
    padding: 0.42rem 1rem; border-radius: 100px;
    background: rgba(212,175,55,0.1); border: 1px solid rgba(212,175,55,0.28);
    color: var(--gold); font-size: 0.72rem; font-weight: 700;
    letter-spacing: 0.12em; text-transform: uppercase;
    margin-bottom: 1.5rem;
  }
  .hero-eyebrow-dot {
    width: 7px; height: 7px; border-radius: 50%;
    background: var(--gold); box-shadow: 0 0 10px var(--gold);
    animation: pulseDot 2.2s ease-in-out infinite;
  }
  @keyframes pulseDot {
    0%, 100% { opacity: 1; transform: scale(1); }
    50% { opacity: 0.45; transform: scale(0.8); }
  }
  .hero h1 {
    font-family: var(--ff);
    font-size: clamp(2.15rem, 3.35vw, 3.15rem);
    font-weight: 800; line-height: 1.15;
    color: var(--white); letter-spacing: -0.025em;
    margin-bottom: 1.35rem; text-align: left;
  }
  .hero h1 em { color: var(--gold); font-style: normal; display: block; }
  .hero-sub {
    font-size: 0.98rem; font-weight: 400; line-height: 1.72;
    color: var(--slate-light); max-width: 520px;
    margin: 0 0 2rem 0; text-align: left;
  }
  .hero-btns {
    display: flex; gap: 1rem; flex-wrap: wrap;
    align-items: center; justify-content: flex-start;
  }
  .hero-micro-trust {
    margin-top: 0.9rem;
    font-size: 0.76rem;
    color: rgba(167, 184, 198, 0.85);
    display: flex;
    align-items: center;
    gap: 0.5rem;
  }
  .hero-micro-trust span {
    color: #34D399;
    font-weight: 700;
  }

  /* HERO BADGES */
  .hero-badges {
    grid-column: 1 / -1; display: grid; grid-template-columns: repeat(3, 1fr);
    gap: 2rem; border-top: 1px solid rgba(255,255,255,.09);
    padding-top: 2.5rem; margin-top: 0.5rem;
  }
  .badge {
    display: flex; align-items: flex-start; gap: 1rem;
  }
  .badge-icon {
    width: 44px; height: 44px; border-radius: 10px;
    background: rgba(212,175,55,0.1); border: 1px solid rgba(212,175,55,0.22);
    color: var(--gold); flex-shrink: 0;
    display: flex; align-items: center; justify-content: center;
  }
  .badge-text {
    text-align: left;
  }
  .badge-text h4 {
    font-size: 0.95rem; font-weight: 700; color: var(--white); margin-bottom: 0.25rem; text-align: left;
  }
  .badge-text p {
    font-size: 0.82rem; color: var(--slate-light); line-height: 1.55; margin: 0; text-align: left;
  }

  /* WHAT WE BUILD */
  .build-section { background: var(--white); padding: 6rem 0; }
  .build-header {
    display: flex;
    justify-content: space-between;
    align-items: flex-end;
    gap: 2rem;
    margin-bottom: 3.25rem;
    flex-wrap: wrap;
  }
  .build-header-left { max-width: 620px; }
  .build-header-right { max-width: 420px; }
  .build-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 1.75rem; align-items: stretch; }
  .build-card {
    position: relative; overflow: hidden;
    border-radius: var(--radius-lg);
    background: linear-gradient(160deg, #0C2545 0%, #071932 100%);
    padding: 2.4rem 2.1rem 2rem;
    display: flex; flex-direction: column;
    border: 1px solid rgba(212,175,55,0.18);
    box-shadow: 0 18px 40px rgba(0, 17, 40, 0.14);
    transition: transform 0.35s cubic-bezier(0.22, 1, 0.36, 1), box-shadow 0.35s ease, border-color 0.35s ease;
  }
  .build-card.featured {
    background: linear-gradient(155deg, #11325C 0%, #091E3A 100%);
    border-color: rgba(212, 175, 55, 0.55);
    box-shadow: 0 24px 56px rgba(0, 17, 40, 0.24);
  }
  .build-card:hover {
    transform: translateY(-6px);
    box-shadow: 0 28px 64px rgba(0,17,40,.28);
    border-color: rgba(212,175,55,0.65);
  }
  .build-card-accent {
    position: absolute; top: 0; left: 0; right: 0; height: 3px;
    background: linear-gradient(90deg, var(--gold), var(--gold-light));
  }
  .build-card-top {
    display: flex; align-items: center; justify-content: space-between;
    margin-bottom: 1.5rem;
  }
  .build-icon {
    width: 50px; height: 50px; border-radius: var(--radius-md);
    background: rgba(212,175,55,.12); border: 1px solid rgba(212,175,55,.26);
    display: flex; align-items: center; justify-content: center;
  }
  .build-pill {
    font-size: 0.64rem; font-weight: 700; letter-spacing: 0.08em;
    text-transform: uppercase; padding: 0.28rem 0.75rem; border-radius: 100px;
    background: rgba(212, 175, 55, 0.14); color: var(--gold-light);
    border: 1px solid rgba(212, 175, 55, 0.3);
  }
  .build-card.featured .build-pill {
    background: var(--gold); color: #091529; border-color: var(--gold);
  }
  .build-card h3 { font-size: 1.2rem; font-weight: 800; color: var(--white); margin-bottom: .7rem; line-height: 1.3; }
  .build-card p { font-size: .875rem; line-height: 1.75; color: var(--slate-light); margin-bottom: 1.5rem; }
  .build-features { list-style: none; display: flex; flex-direction: column; gap: .6rem; margin-bottom: 2rem; flex: 1; }
  .build-features li { display: flex; align-items: flex-start; gap: .6rem; font-size: .82rem; color: rgba(255,255,255,0.88); line-height: 1.5; }
  .build-features li::before {
    content: '✓'; display: inline-flex; align-items: center; justify-content: center;
    width: 17px; height: 17px; border-radius: 50%;
    background: rgba(212,175,55,0.18); color: var(--gold-light);
    font-size: 0.62rem; font-weight: 800; flex-shrink: 0; margin-top: 2px;
  }
  .build-cta {
    display: inline-flex; align-items: center; justify-content: space-between;
    font-size: .78rem; font-weight: 700; letter-spacing: .07em;
    text-transform: uppercase; color: var(--gold); text-decoration: none;
    border-top: 1px solid rgba(255,255,255,.1); padding-top: 1.25rem;
    transition: color 0.25s ease, transform 0.25s ease;
  }
  .build-cta:hover { color: var(--gold-light); transform: translateX(4px); }

  /* KEUNGGULAN / EDITORIAL SPLIT (Pengganti Pillars AI Slop) */
  .edge-section {
    background: var(--off-white);
    padding: 6rem 0;
    border-top: 1px solid rgba(0, 17, 40, 0.06);
  }
  .edge-layout {
    display: grid;
    grid-template-columns: 0.85fr 1.15fr;
    gap: 4.5rem;
    align-items: start;
  }
  .edge-sticky {
    position: sticky;
    top: 6.5rem;
  }
  .edge-sticky p {
    font-size: 0.95rem;
    line-height: 1.8;
    color: var(--slate);
    margin-bottom: 2rem;
  }
  .edge-link {
    display: inline-flex;
    align-items: center;
    gap: 0.5rem;
    font-size: 0.82rem;
    font-weight: 700;
    letter-spacing: 0.06em;
    text-transform: uppercase;
    color: var(--navy);
    text-decoration: none;
    padding-bottom: 0.35rem;
    border-bottom: 2px solid var(--gold);
    transition: color 0.25s ease, gap 0.25s ease;
  }
  .edge-link:hover {
    color: var(--gold-dim);
    gap: 0.8rem;
  }

  .edge-grid {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 1.25rem;
  }
  .edge-item {
    background: var(--white);
    border: 1px solid rgba(0, 17, 40, 0.08);
    border-radius: var(--radius-md);
    padding: 2rem 1.85rem;
    display: flex;
    flex-direction: column;
    transition: border-color 0.3s ease, box-shadow 0.3s ease, transform 0.3s ease;
  }
  .edge-item:hover {
    border-color: rgba(212, 175, 55, 0.55);
    box-shadow: 0 16px 38px rgba(0, 17, 40, 0.07);
    transform: translateY(-4px);
  }
  .edge-item.wide {
    grid-column: 1 / -1;
    background: linear-gradient(135deg, #0A2342 0%, #11325C 100%);
    border-color: rgba(212, 175, 55, 0.35);
    display: grid;
    grid-template-columns: 1fr auto;
    gap: 2rem;
    align-items: center;
  }
  .edge-meta {
    font-size: 0.68rem;
    font-weight: 700;
    letter-spacing: 0.1em;
    text-transform: uppercase;
    color: var(--gold-dim);
    margin-bottom: 0.7rem;
  }
  .edge-item.wide .edge-meta {
    color: var(--gold-light);
  }
  .edge-item h3 {
    font-size: 1.1rem;
    font-weight: 800;
    color: var(--navy);
    margin-bottom: 0.55rem;
    line-height: 1.3;
  }
  .edge-item.wide h3 {
    color: var(--white);
    font-size: 1.2rem;
  }
  .edge-item p {
    font-size: 0.86rem;
    line-height: 1.72;
    color: var(--slate);
  }
  .edge-item.wide p {
    color: var(--slate-light);
    max-width: 540px;
  }

  /* CTA DARK OVERRIDE */
  .cta-dark {
    background: linear-gradient(135deg, #0A2342 0%, #11325C 52%, #071932 100%);
  }
  .cta-micro {
    margin-top: 1.15rem;
    font-size: 0.78rem;
    color: rgba(167, 184, 198, 0.85);
  }
  .cta-micro span {
    color: #34D399;
    font-weight: 700;
  }

  @media (max-width: 1024px) {
    .home-container { padding: 0 1.5rem; }
    .hero-inner { grid-template-columns: 1fr; padding: 7rem 1.5rem 3.5rem; gap: 2.5rem; }
    .hero-badges { grid-template-columns: 1fr; gap: 1.25rem; }
    .build-grid { grid-template-columns: 1fr; }
    .edge-layout { grid-template-columns: 1fr; gap: 2.5rem; }
    .edge-sticky { position: static; }
    .edge-grid { grid-template-columns: 1fr; }
    .edge-item.wide { grid-template-columns: 1fr; gap: 1.25rem; }
  }
`;

const IcoWeb = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#D4AF37" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="3" width="20" height="14" rx="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/>
    <polyline points="6 8 10 11 6 14"/><line x1="13" y1="14" x2="18" y2="14"/>
  </svg>
);
const IcoOps = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#D4AF37" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/>
    <path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>
  </svg>
);
const IcoGrowth = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#D4AF37" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="22 7 13.5 15.5 8.5 10.5 2 17"/><polyline points="16 7 22 7 22 13"/>
  </svg>
);

function useReveal() {
  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => entries.forEach((e, i) => {
        if (e.isIntersecting) {
          setTimeout(() => e.target.classList.add('visible'), i * 90);
          obs.unobserve(e.target);
        }
      }),
      { threshold: 0.07 }
    );
    document.querySelectorAll('.reveal').forEach(el => obs.observe(el));
    return () => obs.disconnect();
  }, []);
}

const BUILD_CARDS = [
  {
    num: '01',
    pill: 'Digital Build',
    featured: false,
    icon: <IcoWeb />,
    title: 'Website & Aplikasi Bisnis',
    desc: 'Kami merancang website dan aplikasi yang cepat, kredibel, dan terstruktur jelas agar calon pelanggan langsung paham produk Anda dan nyaman menghubungi.',
    features: [
      'Company profile & landing page siap pakai',
      'Aplikasi web & mobile sesuai alur bisnis',
      'Dashboard admin mudah dikelola sendiri',
      'Optimasi kecepatan & tampilan responsif',
    ],
    cta: 'Pelajari Layanan',
    to: '/services',
  },
  {
    num: '02',
    pill: 'Unggulan • HR & Ops',
    featured: true,
    icon: <IcoOps />,
    title: 'Sistem Operasional & HR',
    desc: 'Rapikan operasional harian tanpa kerja manual berulang. Spesialisasi kami membantu perusahaan membangun sistem HR, payroll, dan template kerja otomatis.',
    features: [
      'Sistem HR, absensi & perhitungan payroll otomatis',
      'Template keuangan, arus kas & kontrol operasional',
      'Penataan SOP, KPI & struktur kerja tim',
      'Siap disesuaikan untuk UMKM hingga korporat',
    ],
    cta: 'Lihat Detail Sistem',
    to: '/services',
  },
  {
    num: '03',
    pill: 'Scale-Up',
    featured: false,
    icon: <IcoGrowth />,
    title: 'Dukungan Pertumbuhan Bisnis',
    desc: 'Pendampingan praktis bagi pemilik usaha untuk menekan kebocoran biaya, merapikan proyeksi keuangan, dan menyiapkan ekspansi menuju profit lebih besar.',
    features: [
      'Evaluasi alur bisnis & efisiensi biaya',
      'Perencanaan keuangan & proyeksi arus kas',
      'Pendampingan startup tahap awal & validasi',
      'Siap terintegrasi ke ekosistem InvestGuard',
    ],
    cta: 'Diskusi Pertumbuhan',
    to: '/services',
  },
];

export default function Home() {
  useReveal();
  useEffect(() => { window.scrollTo(0, 0); }, []);

  const websiteSchema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "name": "ARRIVAR.id",
    "url": "https://arrivar.id",
  };

  return (
    <>
      <style>{BRAND_CSS}</style>
      <style>{css}</style>
      <Helmet>
        <title>ARRIVAR Indonesia — Solusi untuk Ekosistem Digital, Operasional &amp; Bisnis</title>
        <meta
          name="description"
          content="ARRIVAR Indonesia menghadirkan solusi praktis untuk pembuatan website & aplikasi, sistem operasional & HR siap pakai, serta dukungan aplikasi penunjang bisnis."
        />
        <script type="application/ld+json">{JSON.stringify(websiteSchema)}</script>
      </Helmet>

      <Navbar />

      {/* HERO */}
      <section className="hero">
        <div className="hero-bg" />
        <div className="hero-pattern" />
        <div className="hero-mark" aria-hidden="true">A</div>
        <div className="hero-inner">
          <div className="hero-content">
            <div className="hero-eyebrow">
              <span className="hero-eyebrow-dot" />
              ARRIVAR INDONESIA • SOLUSI UNTUK EKOSISTEM DIGITAL
            </div>
            <h1>
              Sistem Digital Siap Pakai.<br />
              Operasional Lebih Rapi.<br />
              <em>Bisnis &amp; Karier Berjalan Lancar.</em>
            </h1>
            <p className="hero-sub">
              Kami menghadirkan solusi praktis yang langsung berdampak pada pertumbuhan Anda—mulai dari pembuatan website &amp; aplikasi, sistem dan template operasional kerja siap pakai, hingga dukungan aplikasi untuk menunjang bisnis Anda.
            </p>
            <div className="hero-btns">
              <a
                href={buildWaLink('Halo ARRIVAR Indonesia, saya ingin berdiskusi mengenai solusi digital untuk bisnis saya.')}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary"
                style={{ backgroundColor: 'var(--gold)', color: '#091529', border: 'none' }}
              >
                Hubungi Kami via WhatsApp →
              </a>
              <Link to="/services" className="btn-outline">
                Lihat Layanan Kami →
              </Link>
            </div>
            <div className="hero-micro-trust">
              <span>●</span> Respon cepat via WhatsApp • Diskusi sesuai kebutuhan bisnismu
            </div>
          </div>

          <HeroMotionShowcase />

          <div className="hero-badges">
            <div className="badge">
              <div className="badge-icon">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="M9 12l2 2 4-4"/></svg>
              </div>
              <div className="badge-text">
                <h4>Sistem Digital Siap Pakai</h4>
                <p>Website, aplikasi, dan tools bisnis yang dirancang rapi agar langsung bisa dioperasikan tanpa rumit.</p>
              </div>
            </div>
            <div className="badge">
              <div className="badge-icon">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/></svg>
              </div>
              <div className="badge-text">
                <h4>Operasional Kerja Lebih Efisien</h4>
                <p>Sistem dan template kerja otomatis untuk memangkas pekerjaan manual dan menjaga akurasi data.</p>
              </div>
            </div>
            <div className="badge">
              <div className="badge-icon">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>
              </div>
              <div className="badge-text">
                <h4>Dukungan Ekosistem Terpadu</h4>
                <p>Terhubung dengan layanan HR, aplikasi penunjang bisnis &amp; finansial, hingga pengembangan karier.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SOLUSI UTAMA */}
      <section className="build-section" id="build">
        <div className="home-container">
          <div className="build-header">
            <div className="build-header-left">
              <div className="section-eyebrow reveal">SOLUSI UTAMA</div>
              <h2 className="section-title reveal" style={{ marginBottom: 0 }}>
                Solusi Praktis yang <em>Langsung Bisa Anda Pakai</em>
              </h2>
            </div>
            <div className="build-header-right">
              <p className="section-body reveal" style={{ margin: 0 }}>
                Pilih layanan sesuai tahap bisnis Anda—mulai dari website profesional, sistem operasional HR, hingga dukungan ekspansi usaha.
              </p>
            </div>
          </div>

          <div className="build-grid">
            {BUILD_CARDS.map(card => (
              <div className={`build-card reveal ${card.featured ? 'featured' : ''}`} key={card.num}>
                <div className="build-card-accent" />
                <div className="build-card-top">
                  <div className="build-icon">{card.icon}</div>
                  <span className="build-pill">{card.pill}</span>
                </div>
                <h3>{card.title}</h3>
                <p>{card.desc}</p>
                <ul className="build-features">
                  {card.features.map((f, i) => <li key={i}>{f}</li>)}
                </ul>
                <Link to={card.to} className="build-cta">
                  <span>{card.cta}</span>
                  <span>→</span>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* MENGAPA ARRIVAR — EDITORIAL SPLIT (NON-AI-SLOP) */}
      <section className="edge-section" id="keunggulan">
        <div className="home-container">
          <div className="edge-layout">
            <div className="edge-sticky reveal">
              <span className="section-eyebrow">Pendekatan Kami</span>
              <h2 className="section-title">
                Dibangun untuk Dipakai, <em>Bukan Sekadar Pajangan</em>
              </h2>
              <div className="gold-bar" />
              <p>
                Banyak sistem digital terlihat rumit tapi tidak membantu kerja harian. Di ARRIVAR, setiap website, sistem operasional HR, dan dukungan bisnis dirancang agar langsung memangkas pekerjaan manual dan terasa dampaknya di laporan bisnis Anda.
              </p>
              <Link to="/about" className="edge-link">
                Kenali ARRIVAR Lebih Dekat →
              </Link>
            </div>

            <div className="edge-grid">
              <div className="edge-item reveal">
                <span className="edge-meta">01 • Efisiensi Operasional</span>
                <h3>Sistem Kerja Jauh Lebih Rapi</h3>
                <p>
                  Dari rekap absensi, perhitungan payroll, hingga laporan arus kas—semua disusun otomatis agar tim Anda fokus pada pekerjaan yang menghasilkan.
                </p>
              </div>

              <div className="edge-item reveal">
                <span className="edge-meta">02 • Tanpa Jargon Rumit</span>
                <h3>Komunikasi Jelas &amp; Transparan</h3>
                <p>
                  Anda tahu persis apa yang sedang dibangun, estimasi waktunya, dan bagaimana cara mengoperasikannya setelah selesai.
                </p>
              </div>

              <div className="edge-item wide reveal">
                <div>
                  <span className="edge-meta">03 • Skalabilitas &amp; Profit</span>
                  <h3>Siap Terintegrasi Saat Bisnis Anda Bertumbuh</h3>
                  <p>
                    Mulai dari website company profile hingga integrasi ke ekosistem aplikasi penunjang seperti InvestGuard untuk membantu Anda memantau dan memaksimalkan pertumbuhan keuntungan jangka panjang.
                  </p>
                </div>
                <a
                  href={buildWaLink('Halo ARRIVAR Indonesia, saya ingin berdiskusi tentang sistem yang paling cocok untuk bisnis saya.')}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary"
                >
                  Diskusi Sekarang →
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="cta-dark" id="kontak">
        <div className="cta-dark-inner reveal">
          <div className="section-eyebrow" style={{ textAlign: 'center', marginBottom: '.75rem' }}>Mulai Sekarang</div>
          <h2 className="section-title light" style={{ textAlign: 'center' }}>
            Siap Merapikan Sistem &amp; <em>Menumbuhkan Bisnis Anda?</em>
          </h2>
          <div className="gold-bar center" style={{ marginBottom: '1.5rem' }} />
          <p className="section-body light" style={{ textAlign: 'center', margin: '0 auto 2.25rem' }}>
            Ceritakan kebutuhan website, sistem operasional HR, atau rencana pengembangan usaha Anda. Kami bantu petakan solusi yang paling masuk akal dan langsung bisa dijalankan.
          </p>
          <div className="btn-group center">
            <a
              href={buildWaLink('Halo ARRIVAR Indonesia, saya ingin berdiskusi mengenai solusi digital dan sistem operasional untuk bisnis saya.')}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary"
            >
              Hubungi via WhatsApp →
            </a>
            <a href="mailto:admin@arrivar.id" className="btn-outline">
              Kirim Email
            </a>
          </div>
          <div className="cta-micro">
            <span>●</span> Respon cepat via WhatsApp • Bebas tanya-tanya dulu
          </div>
        </div>
      </section>

      <Footer />
      <ScrollTop />
    </>
  );
}