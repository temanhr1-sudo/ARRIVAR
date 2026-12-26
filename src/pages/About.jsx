import React, { useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import ScrollTop from '../components/ScrollTop';
import { BRAND_CSS } from '../styles/brand.css.js';

const WA_NUMBER = '6285144914866';

const buildWaLink = (message) =>
  `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(message)}`;

const css = `
  /* Sejajar penuh dengan #navbar (padding 4rem) agar tidak terdorong ke dalam */
  .about-container {
    width: 100%;
    max-width: 1920px;
    margin: 0 auto;
    padding: 0 4rem;
  }

  .section-title,
  .vm-vision-box h3,
  .vm-mission-item h4,
  .about-banner h2 {
    font-family: var(--ff);
    letter-spacing: -0.02em;
  }

  /* PAGE HERO — seragam dengan Home.jsx & Services.jsx */
  .page-hero {
    background: linear-gradient(135deg, #0A2342 0%, #11325C 48%, #071932 100%);
    padding: 9.5rem 4rem 5.5rem;
    text-align: center;
    position: relative;
    overflow: hidden;
    border-bottom: 1px solid rgba(212, 175, 55, 0.22);
  }
  .page-hero::before {
    content: '';
    position: absolute;
    inset: 0;
    background:
      radial-gradient(ellipse 65% 60% at 75% 40%, rgba(212, 175, 55, 0.16) 0%, transparent 68%),
      radial-gradient(ellipse 60% 55% at 20% 20%, rgba(46, 118, 198, 0.24) 0%, transparent 65%);
    pointer-events: none;
  }
  .page-hero::after {
    content: '';
    position: absolute;
    inset: 0;
    opacity: 0.06;
    background-image:
      repeating-linear-gradient(0deg, transparent, transparent 59px, var(--gold) 59px, var(--gold) 60px),
      repeating-linear-gradient(90deg, transparent, transparent 59px, var(--gold) 59px, var(--gold) 60px);
    pointer-events: none;
  }
  .page-hero-inner {
    position: relative;
    z-index: 2;
    max-width: 860px;
    margin: 0 auto;
  }
  .page-hero-pill {
    display: inline-flex;
    align-items: center;
    gap: 0.5rem;
    padding: 0.42rem 1rem;
    border-radius: 100px;
    background: rgba(212, 175, 55, 0.1);
    border: 1px solid rgba(212, 175, 55, 0.28);
    color: var(--gold);
    font-size: 0.7rem;
    font-weight: 700;
    letter-spacing: 0.12em;
    text-transform: uppercase;
    margin-bottom: 1.4rem;
  }
  .page-hero-pill span {
    width: 6px;
    height: 6px;
    border-radius: 50%;
    background: var(--gold);
    box-shadow: 0 0 8px var(--gold);
  }
  .page-hero h1 {
    font-family: var(--ff);
    font-size: clamp(2.15rem, 4.2vw, 3.45rem);
    font-weight: 800;
    line-height: 1.15;
    color: var(--white);
    letter-spacing: -0.02em;
    margin: 0 0 1.25rem;
  }
  .page-hero h1 em {
    color: var(--gold);
    font-style: normal;
  }
  .page-hero p {
    font-size: 0.98rem;
    line-height: 1.78;
    color: var(--slate-light);
    max-width: 660px;
    margin: 0 auto;
  }

  /* STORY SECTION */
  .about-story {
    background: var(--white);
    padding: 6rem 0;
  }
  .story-grid {
    display: grid;
    grid-template-columns: 1.15fr 0.85fr;
    gap: 4.5rem;
    align-items: center;
  }
  .quote-card {
    background: linear-gradient(155deg, #0C2545 0%, #071932 100%);
    border: 1px solid rgba(212, 175, 55, 0.32);
    border-radius: var(--radius-lg);
    padding: 2.75rem 2.5rem;
    position: relative;
    box-shadow: 0 24px 56px rgba(0, 17, 40, 0.18);
  }
  .quote-card::before {
    content: '"';
    position: absolute;
    top: -1.4rem;
    left: 2rem;
    font-size: 5.5rem;
    color: var(--gold);
    opacity: 0.22;
    font-family: Georgia, serif;
    line-height: 1;
  }
  .quote-text {
    font-size: 1.08rem;
    font-weight: 500;
    line-height: 1.85;
    color: var(--white);
    font-style: italic;
  }
  .quote-meta {
    margin-top: 1.5rem;
    padding-top: 1.35rem;
    border-top: 1px solid rgba(255, 255, 255, 0.1);
  }
  .quote-name {
    font-size: 0.96rem;
    font-weight: 700;
    color: var(--white);
  }
  .quote-role {
    font-size: 0.68rem;
    font-weight: 700;
    letter-spacing: 0.1em;
    text-transform: uppercase;
    color: var(--gold);
    margin-top: 0.2rem;
  }

  /* VISI & MISI — EDITORIAL ARCHITECTURAL LAYOUT (FULL WIDTH, NON-AI-SLOP) */
  .about-vm {
    background: var(--off-white);
    padding: 6rem 0;
    border-top: 1px solid rgba(0, 17, 40, 0.06);
  }
  .vm-layout {
    display: grid;
    grid-template-columns: 0.92fr 1.08fr;
    gap: 3.5rem;
    align-items: stretch;
  }
  .vm-vision-box {
    background: linear-gradient(155deg, #0A2342 0%, #11325C 58%, #071932 100%);
    border: 1px solid rgba(212, 175, 55, 0.32);
    border-radius: var(--radius-lg);
    padding: 3.25rem 3rem;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    position: relative;
    overflow: hidden;
    box-shadow: 0 24px 56px rgba(0, 17, 40, 0.18);
  }
  .vm-vision-box::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    height: 4px;
    background: linear-gradient(90deg, var(--gold), var(--gold-light));
  }
  .vm-vision-box::after {
    content: '';
    position: absolute;
    inset: 0;
    background: radial-gradient(circle at 85% 20%, rgba(212, 175, 55, 0.16), transparent 60%);
    pointer-events: none;
  }
  .vm-vision-top {
    position: relative;
    z-index: 1;
  }
  .vm-label {
    display: inline-block;
    font-size: 0.68rem;
    font-weight: 700;
    letter-spacing: 0.16em;
    text-transform: uppercase;
    color: var(--gold);
    margin-bottom: 1.25rem;
  }
  .vm-vision-box h3 {
    font-size: clamp(1.65rem, 2.5vw, 2.25rem);
    font-weight: 800;
    line-height: 1.25;
    color: var(--white);
    margin-bottom: 1.4rem;
  }
  .vm-vision-box h3 em {
    color: var(--gold);
    font-style: normal;
  }
  .vm-vision-box p {
    font-size: 0.96rem;
    line-height: 1.82;
    color: var(--slate-light);
  }
  .vm-vision-foot {
    position: relative;
    z-index: 1;
    margin-top: 2.5rem;
    padding-top: 1.5rem;
    border-top: 1px solid rgba(255, 255, 255, 0.1);
    display: flex;
    justify-content: space-between;
    align-items: center;
    font-size: 0.75rem;
    font-weight: 600;
    color: rgba(255, 255, 255, 0.72);
    letter-spacing: 0.05em;
    text-transform: uppercase;
  }
  .vm-vision-foot span {
    color: var(--gold);
  }

  /* Right Column: Misi Editorial List */
  .vm-mission-col {
    display: flex;
    flex-direction: column;
    justify-content: center;
  }
  .vm-mission-head {
    margin-bottom: 1.75rem;
  }
  .vm-mission-list {
    display: flex;
    flex-direction: column;
    border-top: 1px solid rgba(0, 17, 40, 0.12);
  }
  .vm-mission-item {
    display: grid;
    grid-template-columns: 56px 1fr;
    gap: 1.25rem;
    align-items: start;
    padding: 1.6rem 1.25rem 1.6rem 1rem;
    border-bottom: 1px solid rgba(0, 17, 40, 0.12);
    border-left: 3px solid transparent;
    transition: background 0.25s ease, border-left-color 0.25s ease, padding-left 0.25s ease;
  }
  .vm-mission-item:hover {
    background: var(--white);
    border-left-color: var(--gold);
    padding-left: 1.5rem;
  }
  .vm-num {
    font-size: 1.15rem;
    font-weight: 800;
    color: var(--gold-dim);
    line-height: 1.3;
    font-variant-numeric: tabular-nums;
  }
  .vm-mission-item h4 {
    font-size: 1.02rem;
    font-weight: 700;
    color: var(--navy);
    margin-bottom: 0.35rem;
    line-height: 1.3;
  }
  .vm-mission-item p {
    font-size: 0.88rem;
    line-height: 1.7;
    color: var(--slate);
  }

  /* CTA BANNER — FULL WIDTH EXECUTIVE DARK CARD */
  .about-cta-wrap {
    background: var(--white);
    padding: 5.5rem 0 6.5rem;
  }
  .about-banner {
    position: relative;
    overflow: hidden;
    background: linear-gradient(135deg, #0A2342 0%, #11325C 52%, #071932 100%);
    border: 1px solid rgba(212, 175, 55, 0.35);
    border-radius: var(--radius-lg);
    padding: 4rem 4.25rem;
    display: grid;
    grid-template-columns: 1.25fr 0.75fr;
    gap: 3rem;
    align-items: center;
    box-shadow: 0 28px 64px rgba(0, 17, 40, 0.22);
  }
  .about-banner::before {
    content: '';
    position: absolute;
    inset: 0;
    background: radial-gradient(ellipse 55% 80% at 88% 50%, rgba(212, 175, 55, 0.18), transparent 68%);
    pointer-events: none;
  }
  .about-banner::after {
    content: '';
    position: absolute;
    inset: 0;
    opacity: 0.055;
    background-image:
      repeating-linear-gradient(0deg, transparent, transparent 59px, var(--gold) 59px, var(--gold) 60px),
      repeating-linear-gradient(90deg, transparent, transparent 59px, var(--gold) 59px, var(--gold) 60px);
    pointer-events: none;
  }
  .about-banner-left {
    position: relative;
    z-index: 1;
    text-align: left;
  }
  .about-banner h2 {
    font-size: clamp(1.85rem, 3vw, 2.65rem);
    font-weight: 800;
    line-height: 1.18;
    color: var(--white);
    margin-bottom: 1rem;
  }
  .about-banner h2 em {
    color: var(--gold);
    font-style: normal;
  }
  .about-banner p {
    font-size: 0.96rem;
    line-height: 1.78;
    color: var(--slate-light);
    max-width: 600px;
  }
  .about-banner-right {
    position: relative;
    z-index: 1;
    display: flex;
    flex-direction: column;
    align-items: flex-end;
    gap: 0.9rem;
  }
  .about-banner-actions {
    display: flex;
    flex-direction: column;
    gap: 0.85rem;
    width: 100%;
    max-width: 310px;
  }
  .about-banner-actions .btn-primary,
  .about-banner-actions .btn-outline {
    width: 100%;
    justify-content: center;
  }
  .about-banner-micro {
    font-size: 0.76rem;
    color: rgba(167, 184, 198, 0.88);
    text-align: right;
  }
  .about-banner-micro span {
    color: #34D399;
    font-weight: 700;
  }

  @media (max-width: 1024px) {
    .about-container { padding: 0 1.5rem; }
    .page-hero { padding: 8rem 1.5rem 4.5rem; }
    .story-grid,
    .vm-layout,
    .about-banner {
      grid-template-columns: 1fr;
      gap: 2.25rem;
    }
    .vm-vision-box { padding: 2.25rem 1.75rem; }
    .about-banner { padding: 2.75rem 1.75rem; }
    .about-banner-right { align-items: flex-start; }
    .about-banner-actions { max-width: 100%; }
    .about-banner-micro { text-align: left; }
  }
`;

const MISSIONS = [
  {
    num: '01',
    title: 'Website & Aplikasi Bisnis Siap Pakai',
    desc: 'Menghadirkan website dan aplikasi yang cepat, kredibel, dan mudah dioperasikan oleh tim UMKM maupun korporat.',
  },
  {
    num: '02',
    title: 'Sistem Operasional & HR yang Rapi',
    desc: 'Merapikan alur kerja harian—khususnya HR, absensi, payroll, dan kontrol keuangan—agar memangkas pekerjaan manual berulang.',
  },
  {
    num: '03',
    title: 'Dukungan Aplikasi & Skalabilitas Profit',
    desc: 'Menyediakan ekosistem dukungan bisnis, termasuk kesiapan integrasi InvestGuard bagi usaha yang ingin memaksimalkan pertumbuhan keuntungan.',
  },
  {
    num: '04',
    title: 'Eksekusi Transparan Tanpa Ribet',
    desc: 'Menjaga komunikasi yang jelas mulai dari pemetaan kebutuhan, estimasi pengerjaan, hingga sistem berjalan lancar di operasional Anda.',
  },
];

export default function About() {
  const location = useLocation();

  useEffect(() => {
    if (location.hash) {
      const el = document.getElementById(location.hash.substring(1));
      if (el) {
        setTimeout(() => {
          const y = el.getBoundingClientRect().top + window.pageYOffset - 100;
          window.scrollTo({ top: y, behavior: 'smooth' });
        }, 100);
      }
    } else {
      window.scrollTo(0, 0);
    }

    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e, i) => {
          if (e.isIntersecting) {
            setTimeout(() => e.target.classList.add('visible'), i * 80);
            obs.unobserve(e.target);
          }
        });
      },
      { threshold: 0.07 }
    );
    document.querySelectorAll('.reveal').forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, [location]);

  return (
    <>
      <style>{BRAND_CSS}</style>
      <style>{css}</style>
<Helmet>
  <title>Tentang Arrivar Indonesia — Ari Ramadhan Founder | Arrivar.id</title>
  <meta
    name="description"
    content="Kenali PT ARRIVAR INDONESIA (Arrivar.id) yang didirikan oleh Ari Ramadhan. Mitra ekosistem digital untuk pembuatan website, aplikasi, dan template sistem kerja perusahaan."
  />
  <link rel="canonical" href="https://arrivar.id/about" />
</Helmet>

      <Navbar />

      <section className="page-hero">
        <div className="page-hero-inner">
          <div className="page-hero-pill reveal">
            <span />
            TENTANG PT ARRIVAR INDONESIA
          </div>
          <h1 className="reveal">
            Membangun Sistem Digital yang <em>Membuat Bisnis Berjalan Lancar</em>
          </h1>
          <p className="reveal">
            ARRIVAR hadir sebagai mitra strategis bagi pemilik usaha dan profesional yang ingin merapikan operasional, memperkuat kehadiran digital, dan menumbuhkan bisnis secara terukur.
          </p>
        </div>
      </section>

      <section className="about-story">
        <div className="about-container">
          <div className="story-grid">
            <div>
              <span className="section-eyebrow reveal">Latar Belakang</span>
              <h2 className="section-title reveal">
                Mengapa <em>ARRIVAR</em> Hadir?
              </h2>
              <div className="gold-bar reveal" />
              <p style={{ fontSize: '.96rem', lineHeight: 1.85, color: 'var(--slate)', marginBottom: '1.35rem' }} className="reveal">
                Banyak bisnis sebenarnya punya produk bagus, tetapi pertumbuhannya tersendat karena operasional masih manual, sistem HR dan keuangan belum rapi, atau tampilan digitalnya belum meyakinkan calon pembeli.
              </p>
              <p style={{ fontSize: '.96rem', lineHeight: 1.85, color: 'var(--slate)' }} className="reveal">
                PT ARRIVAR INDONESIA hadir untuk menjawab masalah tersebut dengan solusi yang langsung bisa dipakai—mulai dari pembuatan website &amp; aplikasi, sistem operasional perusahaan dengan spesialisasi HR, hingga dukungan ekosistem aplikasi penunjang bisnis.
              </p>
            </div>
            <div className="reveal">
              <div className="quote-card">
                <p className="quote-text">
                  "Tujuan kami sederhana: membantu bisnis Anda berjalan lebih rapi dan efisien lewat sistem digital yang tepat guna, sehingga Anda bisa fokus membesarkan usaha dan karier."
                </p>
                <div className="quote-meta">
                  <div className="quote-name">Ari Ramadhan</div>
                  <div className="quote-role">Founder &amp; CEO, PT ARRIVAR INDONESIA</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* VISI & MISI — FULL WIDTH EDITORIAL SPLIT */}
      <section className="about-vm" id="visi">
        <div className="about-container">
          <div className="vm-layout">
            <div className="vm-vision-box reveal">
              <div className="vm-vision-top">
                <span className="vm-label">Visi Perseroan</span>
                <h3>
                  Ekosistem Digital Terpadu untuk <em>Bisnis yang Rapi &amp; Bertumbuh</em>
                </h3>
                <p>
                  Menjadi mitra ekosistem digital terdepan di Indonesia yang membantu perusahaan merapikan operasional, mempercepat kinerja tim, dan menciptakan pertumbuhan usaha serta karier yang terukur.
                </p>
              </div>
              <div className="vm-vision-foot">
                <span>PT ARRIVAR INDONESIA</span>
                <div>Web &amp; App · Sistem Operasional · Scale-Up</div>
              </div>
            </div>

            <div className="vm-mission-col">
              <div className="vm-mission-head reveal">
                <span className="section-eyebrow">Misi &amp; Fokus Eksekusi</span>
                <h2 className="section-title" style={{ marginBottom: 0 }}>
                  Langkah Nyata yang <em>Kami Jalankan</em>
                </h2>
              </div>

              <div className="vm-mission-list">
                {MISSIONS.map((m) => (
                  <div className="vm-mission-item reveal" key={m.num}>
                    <div className="vm-num">{m.num}</div>
                    <div>
                      <h4>{m.title}</h4>
                      <p>{m.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FULL-WIDTH EXECUTIVE CTA BANNER */}
      <section className="about-cta-wrap" id="kontak">
        <div className="about-container">
          <div className="about-banner reveal">
            <div className="about-banner-left">
              <span className="section-eyebrow">Mulai Kolaborasi</span>
              <h2>
                Siap Merapikan Sistem &amp; <em>Menumbuhkan Bisnis Anda?</em>
              </h2>
              <p>
                Ceritakan kebutuhan website, sistem operasional HR, atau rencana pengembangan usaha Anda. Kami bantu petakan solusi yang paling efisien dan langsung bisa dijalankan.
              </p>
            </div>

            <div className="about-banner-right">
              <div className="about-banner-actions">
                <a
                  href={buildWaLink('Halo ARRIVAR Indonesia, saya ingin berdiskusi mengenai solusi digital dan sistem operasional untuk bisnis saya.')}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary"
                >
                  Hubungi via WhatsApp →
                </a>
                <Link to="/services" className="btn-outline">
                  Lihat Layanan Kami →
                </Link>
              </div>
              <div className="about-banner-micro">
                <span>●</span> Respon cepat • Bebas tanya-tanya dulu
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
      <ScrollTop />
    </>
  );
}