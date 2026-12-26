import React, { useEffect } from 'react';
import { Helmet } from 'react-helmet-async';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import ScrollTop from '../components/ScrollTop';
import { BRAND_CSS } from '../styles/brand.css.js';
import {
  WebAppLiveDemo,
  HrOpsLiveDemo,
  GrowthLiveDemo,
} from '../components/ServiceLiveDemos';

const WA_NUMBER = '6285144914866';

const buildWaLink = (message) =>
  `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(message)}`;

const css = `
  .svc-container {
    width: 100%;
    max-width: 1920px;
    margin: 0 auto;
    padding: 0 4rem;
  }

  .section-title,
  .showcase-title,
  .price-name,
  .svc-banner h2 {
    font-family: var(--ff);
    letter-spacing: -0.02em;
  }

  /* ── HERO EYE-CATCHING (2 KOLOM, FULL WIDTH) ── */
  .svc-hero {
    background: linear-gradient(135deg, #0A2342 0%, #11325C 48%, #071932 100%);
    padding: 8.5rem 0 4.5rem;
    position: relative;
    overflow: hidden;
    border-bottom: 1px solid rgba(212, 175, 55, 0.22);
  }
  .svc-hero::before {
    content: '';
    position: absolute;
    inset: 0;
    background:
      radial-gradient(ellipse 65% 60% at 78% 42%, rgba(212, 175, 55, 0.18) 0%, transparent 68%),
      radial-gradient(ellipse 60% 55% at 18% 20%, rgba(46, 118, 198, 0.25) 0%, transparent 65%);
    pointer-events: none;
  }
  .svc-hero::after {
    content: '';
    position: absolute;
    inset: 0;
    opacity: 0.06;
    background-image:
      repeating-linear-gradient(0deg, transparent, transparent 59px, var(--gold) 59px, var(--gold) 60px),
      repeating-linear-gradient(90deg, transparent, transparent 59px, var(--gold) 59px, var(--gold) 60px);
    pointer-events: none;
  }
  .svc-hero-grid {
    position: relative;
    z-index: 2;
    display: grid;
    grid-template-columns: 1.15fr 0.85fr;
    gap: 3.5rem;
    align-items: center;
  }
  .svc-hero-pill {
    display: inline-flex;
    align-items: center;
    gap: 0.5rem;
    padding: 0.4rem 1rem;
    border-radius: 100px;
    background: rgba(212, 175, 55, 0.12);
    border: 1px solid rgba(212, 175, 55, 0.3);
    color: var(--gold);
    font-size: 0.7rem;
    font-weight: 700;
    letter-spacing: 0.12em;
    text-transform: uppercase;
    margin-bottom: 1.25rem;
  }
  .svc-hero-pill span {
    width: 6px; height: 6px; border-radius: 50%;
    background: var(--gold); box-shadow: 0 0 8px var(--gold);
  }
  .svc-hero h1 {
    font-family: var(--ff);
    font-size: clamp(2.15rem, 3.6vw, 3.35rem);
    font-weight: 800;
    line-height: 1.14;
    color: var(--white);
    letter-spacing: -0.025em;
    margin-bottom: 1.2rem;
  }
  .svc-hero h1 em { color: var(--gold); font-style: normal; }
  .svc-hero-sub {
    font-size: 0.98rem;
    line-height: 1.75;
    color: var(--slate-light);
    max-width: 580px;
    margin-bottom: 1.85rem;
  }
  .svc-hero-actions {
    display: flex;
    gap: 1rem;
    flex-wrap: wrap;
    margin-bottom: 1.25rem;
  }
  .svc-hero-jumps {
    display: flex;
    gap: 0.6rem;
    flex-wrap: wrap;
  }
  .svc-jump-link {
    font-size: 0.74rem;
    font-weight: 600;
    color: var(--slate-light);
    background: rgba(255,255,255,0.05);
    border: 1px solid rgba(255,255,255,0.12);
    padding: 0.38rem 0.85rem;
    border-radius: 100px;
    text-decoration: none;
    transition: all 0.25s ease;
  }
  .svc-jump-link:hover {
    border-color: var(--gold);
    color: var(--gold-light);
  }

  /* Kartu Ringkasan di Kanan Hero */
  .svc-hero-card {
    background: rgba(9, 24, 46, 0.78);
    border: 1px solid rgba(212, 175, 55, 0.32);
    border-radius: 18px;
    padding: 1.85rem;
    backdrop-filter: blur(14px);
    box-shadow: 0 28px 60px rgba(0, 8, 22, 0.45);
  }
  .svc-hero-card-title {
    font-size: 0.72rem;
    font-weight: 700;
    letter-spacing: 0.12em;
    text-transform: uppercase;
    color: var(--gold);
    margin-bottom: 1.15rem;
  }
  .svc-hero-metrics {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 0.9rem;
    margin-bottom: 1.25rem;
  }
  .svc-hm-box {
    background: rgba(255,255,255,0.04);
    border: 1px solid rgba(255,255,255,0.08);
    border-radius: 12px;
    padding: 1rem;
  }
  .svc-hm-box strong {
    display: block;
    font-size: 1.35rem;
    font-weight: 800;
    color: var(--white);
    margin-bottom: 0.2rem;
  }
  .svc-hm-box span {
    font-size: 0.72rem;
    color: var(--slate-light);
  }
  .svc-brand-bar {
    padding-top: 1.1rem;
    border-top: 1px solid rgba(255,255,255,0.1);
  }
  .svc-brand-bar small {
    display: block;
    font-size: 0.68rem;
    color: var(--slate-light);
    margin-bottom: 0.65rem;
    text-transform: uppercase;
    letter-spacing: 0.08em;
  }
  .svc-brand-pills {
    display: flex;
    flex-wrap: wrap;
    gap: 0.5rem;
  }
  .svc-brand-pill {
    font-size: 0.72rem;
    font-weight: 700;
    color: var(--white);
    background: rgba(212, 175, 55, 0.12);
    border: 1px solid rgba(212, 175, 55, 0.28);
    padding: 0.3rem 0.75rem;
    border-radius: 6px;
  }

  /* ── INTERACTIVE SERVICE SHOWCASE (NON-AI-SLOP) ── */
  .showcase-section {
    background: var(--white);
    padding: 5.5rem 0;
  }
  .showcase-block {
    display: grid;
    grid-template-columns: 1fr 1.05fr;
    gap: 4rem;
    align-items: center;
    padding: 3.5rem 0;
    border-bottom: 1px solid rgba(0, 17, 40, 0.08);
  }
  .showcase-block:first-child { padding-top: 0; }
  .showcase-block:last-child { border-bottom: none; padding-bottom: 0; }
  .showcase-block.reverse .showcase-info { order: 2; }
  .showcase-block.reverse .showcase-demo { order: 1; }

  .showcase-tag {
    display: inline-block;
    font-size: 0.68rem;
    font-weight: 700;
    letter-spacing: 0.12em;
    text-transform: uppercase;
    color: var(--gold-dim);
    background: rgba(212, 175, 55, 0.12);
    border: 1px solid rgba(212, 175, 55, 0.3);
    padding: 0.28rem 0.85rem;
    border-radius: 100px;
    margin-bottom: 1rem;
  }
  .showcase-title {
    font-size: clamp(1.55rem, 2.5vw, 2.2rem);
    font-weight: 800;
    color: var(--navy);
    line-height: 1.22;
    margin-bottom: 0.85rem;
  }
  .showcase-desc {
    font-size: 0.94rem;
    line-height: 1.78;
    color: var(--slate);
    margin-bottom: 1.35rem;
  }
  .showcase-points {
    list-style: none;
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 0.65rem 1rem;
    margin-bottom: 1.5rem;
  }
  .showcase-points li {
    display: flex;
    align-items: flex-start;
    gap: 0.55rem;
    font-size: 0.84rem;
    font-weight: 500;
    color: var(--navy);
  }
  .showcase-points li::before {
    content: '✓';
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 18px; height: 18px; border-radius: 50%;
    background: rgba(212, 175, 55, 0.18);
    color: var(--gold-dim);
    font-size: 0.64rem; font-weight: 800;
    flex-shrink: 0; margin-top: 2px;
  }
  .showcase-brands {
    background: var(--off-white);
    border: 1px solid rgba(0, 17, 40, 0.07);
    border-radius: 10px;
    padding: 0.85rem 1.1rem;
    margin-bottom: 1.5rem;
  }
  .showcase-brands small {
    display: block;
    font-size: 0.66rem;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 0.08em;
    color: var(--slate);
    margin-bottom: 0.45rem;
  }
  .showcase-brand-list {
    display: flex;
    flex-wrap: wrap;
    gap: 0.5rem;
  }
  .showcase-brand-chip {
    font-size: 0.74rem;
    font-weight: 700;
    color: var(--navy);
    background: var(--white);
    border: 1px solid rgba(0, 17, 40, 0.1);
    padding: 0.25rem 0.7rem;
    border-radius: 6px;
  }

  /* ── PRICING SECTION (TRANSPARAN: SIAP PAKAI vs STANDAR vs CUSTOM) ── */
  .pricing-section {
    background: var(--off-white);
    padding: 6rem 0;
    border-top: 1px solid rgba(0, 17, 40, 0.06);
  }
  .pricing-head {
    display: flex;
    justify-content: space-between;
    align-items: flex-end;
    gap: 2rem;
    margin-bottom: 3.25rem;
    flex-wrap: wrap;
  }
  .pricing-grid {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 1.75rem;
    align-items: stretch;
  }
  .price-card {
    background: var(--white);
    border: 1px solid rgba(0, 17, 40, 0.09);
    border-radius: var(--radius-lg);
    padding: 2.5rem 2.25rem;
    display: flex;
    flex-direction: column;
    position: relative;
    transition: transform 0.3s ease, box-shadow 0.3s ease, border-color 0.3s ease;
  }
  .price-card:hover {
    transform: translateY(-6px);
    box-shadow: 0 22px 50px rgba(0, 17, 40, 0.1);
    border-color: rgba(212, 175, 55, 0.55);
  }
  .price-card.popular {
    background: linear-gradient(160deg, #0A2342 0%, #11325C 60%, #071932 100%);
    border: 1.5px solid rgba(212, 175, 55, 0.6);
    box-shadow: 0 26px 60px rgba(0, 17, 40, 0.22);
  }
  .price-old-row {
    display: flex;
    align-items: center;
    gap: 0.55rem;
    margin-bottom: 0.25rem;
  }
  .price-old {
    font-size: 0.92rem;
    font-weight: 600;
    color: var(--slate-light);
    text-decoration: line-through;
    text-decoration-thickness: 1.5px;
  }
  .price-save-badge {
    font-size: 0.64rem;
    font-weight: 800;
    letter-spacing: 0.04em;
    text-transform: uppercase;
    padding: 0.18rem 0.55rem;
    border-radius: 6px;
    background: rgba(34, 197, 94, 0.12);
    color: #15803D;
    border: 1px solid rgba(34, 197, 94, 0.25);
  }
  .price-card.popular .price-save-badge {
    background: rgba(52, 211, 153, 0.16);
    color: #34D399;
    border-color: rgba(52, 211, 153, 0.35);
  }
  .price-tier {
    display: inline-block;
    width: fit-content;
    font-size: 0.66rem;
    font-weight: 700;
    letter-spacing: 0.1em;
    text-transform: uppercase;
    padding: 0.28rem 0.8rem;
    border-radius: 100px;
    background: rgba(212, 175, 55, 0.12);
    color: var(--gold-dim);
    margin-bottom: 1.15rem;
  }
  .price-card.popular .price-tier {
    background: var(--gold);
    color: #091529;
  }
  .price-name {
    font-size: 1.35rem;
    font-weight: 800;
    color: var(--navy);
    margin-bottom: 0.45rem;
  }
  .price-card.popular .price-name { color: var(--white); }
  .price-desc {
    font-size: 0.85rem;
    line-height: 1.65;
    color: var(--slate);
    margin-bottom: 1.5rem;
  }
  .price-card.popular .price-desc { color: var(--slate-light); }

  .price-amount-box {
    padding: 1.15rem 0;
    border-top: 1px solid rgba(0, 17, 40, 0.08);
    border-bottom: 1px solid rgba(0, 17, 40, 0.08);
    margin-bottom: 1.5rem;
  }
  .price-card.popular .price-amount-box {
    border-color: rgba(255, 255, 255, 0.12);
  }
  .price-start {
    display: block;
    font-size: 0.7rem;
    font-weight: 600;
    text-transform: uppercase;
    letter-spacing: 0.08em;
    color: var(--slate);
    margin-bottom: 0.2rem;
  }
  .price-card.popular .price-start { color: var(--slate-light); }
  .price-amount {
    font-size: 2rem;
    font-weight: 900;
    color: var(--navy);
    line-height: 1.15;
  }
  .price-card.popular .price-amount { color: var(--gold-light); }
  .price-note {
    display: block;
    font-size: 0.74rem;
    color: var(--slate);
    margin-top: 0.3rem;
  }
  .price-card.popular .price-note { color: var(--slate-light); }

  .price-list {
    list-style: none;
    display: flex;
    flex-direction: column;
    gap: 0.7rem;
    margin-bottom: 2rem;
    flex: 1;
  }
  .price-list li {
    display: flex;
    align-items: flex-start;
    gap: 0.6rem;
    font-size: 0.84rem;
    color: var(--navy);
    line-height: 1.5;
  }
  .price-card.popular .price-list li { color: rgba(255, 255, 255, 0.9); }
  .price-list li::before {
    content: '✓';
    color: var(--gold-dim);
    font-weight: 800;
    flex-shrink: 0;
  }
  .price-card.popular .price-list li::before { color: var(--gold-light); }

  .price-btn {
    width: 100%;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    padding: 0.92rem 1.25rem;
    border-radius: var(--radius-sm);
    font-size: 0.8rem;
    font-weight: 700;
    letter-spacing: 0.06em;
    text-transform: uppercase;
    text-decoration: none;
    background: var(--navy);
    color: var(--gold);
    transition: all 0.25s ease;
  }
  .price-btn:hover {
    background: var(--gold);
    color: #091529;
  }
  .price-card.popular .price-btn {
    background: var(--gold);
    color: #091529;
  }
  .price-card.popular .price-btn:hover {
    background: var(--gold-light);
  }

  /* ── FULL-WIDTH EXECUTIVE CTA BANNER ── */
  .svc-cta-wrap {
    background: var(--white);
    padding: 5.5rem 0 6.5rem;
  }
  .svc-banner {
    position: relative;
    overflow: hidden;
    background: linear-gradient(135deg, #0A2342 0%, #11325C 52%, #071932 100%);
    border: 1px solid rgba(212, 175, 55, 0.35);
    border-radius: var(--radius-lg);
    padding: 3.75rem 4rem;
    display: grid;
    grid-template-columns: 1.25fr 0.75fr;
    gap: 3rem;
    align-items: center;
    box-shadow: 0 28px 64px rgba(0, 17, 40, 0.22);
  }
  .svc-banner h2 {
    font-size: clamp(1.8rem, 2.9vw, 2.55rem);
    font-weight: 800;
    color: var(--white);
    line-height: 1.2;
    margin-bottom: 0.85rem;
  }
  .svc-banner h2 em { color: var(--gold); font-style: normal; }
  .svc-banner p {
    font-size: 0.95rem;
    line-height: 1.75;
    color: var(--slate-light);
    max-width: 580px;
  }
  .svc-banner-right {
    display: flex;
    flex-direction: column;
    align-items: flex-end;
    gap: 0.85rem;
  }
  .svc-banner-actions {
    display: flex;
    flex-direction: column;
    gap: 0.8rem;
    width: 100%;
    max-width: 310px;
  }
  .svc-banner-actions .btn-primary,
  .svc-banner-actions .btn-outline {
    width: 100%;
    justify-content: center;
  }
  .svc-banner-micro {
    font-size: 0.76rem;
    color: rgba(167, 184, 198, 0.88);
    text-align: right;
  }
  .svc-banner-micro span { color: #34D399; font-weight: 700; }

  @media (max-width: 1024px) {
    .svc-container { padding: 0 1.5rem; }
    .svc-hero { padding: 7.5rem 0 3.5rem; }
    .svc-hero-grid,
    .showcase-block,
    .pricing-grid,
    .svc-banner {
      grid-template-columns: 1fr;
      gap: 2.25rem;
    }
    .showcase-block.reverse .showcase-info { order: 1; }
    .showcase-block.reverse .showcase-demo { order: 2; }
    .showcase-points { grid-template-columns: 1fr; }
    .svc-banner { padding: 2.5rem 1.75rem; }
    .svc-banner-right { align-items: flex-start; }
    .svc-banner-actions { max-width: 100%; }
    .svc-banner-micro { text-align: left; }
  }
`;

const SHOWCASES = [
  {
    id: 'demo-web',
    reverse: false,
    tag: '01 • Website & Aplikasi Bisnis',
    title: 'Website Cepat & Aplikasi yang Langsung Menghasilkan Prospek',
    desc: 'Bukan sekadar tampilan brosur online. Kami membangun website company profile, landing page, hingga aplikasi web/mobile yang rapi, cepat diakses di HP, dan langsung mengarahkan pengunjung ke WhatsApp Anda.',
    points: [
      'Desain modern sesuai identitas brand',
      'Loading cepat & ramah SEO Google',
      'Dashboard admin mudah dikelola sendiri',
      'Terhubung langsung ke WhatsApp / Email',
    ],
    brands: ['ARRIVAR.id', 'Teman HR', 'InvestGuard Web', 'UMKM & Jasa B2B'],
    demo: <WebAppLiveDemo />,
    waMsg: 'Halo ARRIVAR Indonesia, saya sudah melihat Live Demo Website & Aplikasi dan ingin tanya paket pembuatannya.',
    ctaLabel: 'Pesan Website / Aplikasi →',
  },
  {
    id: 'demo-hr',
    reverse: true,
    tag: '02 • Unggulan • Sistem Operasional & HR',
    title: 'Sistem Operasional Perusahaan & Otomasi HR/Payroll',
    desc: 'Pangkas pekerjaan manual setiap bulan. Spesialisasi kami membantu perusahaan merapikan absensi, perhitungan gaji & PPh 21, slip gaji otomatis, hingga laporan arus kas harian dalam satu sistem yang akurat.',
    points: [
      'Rekap absensi, lembur & cuti otomatis',
      'Hitung payroll, BPJS & PPh 21 akurat',
      'Template laporan keuangan & arus kas',
      'Penataan SOP & KPI tim lebih terukur',
    ],
    brands: ['AbsensiKu', 'Teman HR Suite', 'Tim HR Korporat', 'Perusahaan Distribusi & Jasa'],
    demo: <HrOpsLiveDemo />,
    waMsg: 'Halo ARRIVAR Indonesia, saya tertarik dengan Sistem Operasional & HR (Payroll/Absensi) setelah mencoba simulasinya.',
    ctaLabel: 'Diskusi Sistem HR & Ops →',
  },
  {
    id: 'demo-growth',
    reverse: false,
    tag: '03 • Dukungan Pertumbuhan Bisnis',
    title: 'Optimalkan Efisiensi Biaya & Siapkan Ekspansi Profit',
    desc: 'Untuk pemilik usaha yang ingin naik kelas: kami bantu memetakan kebocoran biaya operasional, menyusun proyeksi keuangan, dan menyiapkan integrasi ke ekosistem aplikasi penunjang seperti InvestGuard.',
    points: [
      'Audit efisiensi biaya & alur operasional',
      'Proyeksi arus kas & target profit jelas',
      'Pendampingan validasi produk & startup',
      'Siap integrasi ke aplikasi InvestGuard',
    ],
    brands: ['InvestGuard Pro', 'PT ARRIVAR INDONESIA', 'Founder & Startup Mitra'],
    demo: <GrowthLiveDemo />,
    waMsg: 'Halo ARRIVAR Indonesia, saya ingin berdiskusi mengenai Dukungan Pertumbuhan Bisnis & efisiensi operasional.',
    ctaLabel: 'Diskusi Pertumbuhan Bisnis →',
  },
];

const PACKAGES = [
  {
    tier: 'Siap Pakai • Starter',
    popular: false,
    name: 'Paket Siap Pakai',
    desc: 'Cocok untuk UMKM, personal brand, atau tim yang ingin langsung jalan cepat dengan biaya paling hemat.',
    startLabel: 'Mulai dari',
    oldPrice: 'Rp 2,5 Jt',
    saveBadge: 'Hemat 40%',
    price: 'Rp 1,5 Jt',
    note: 'Estimasi pengerjaan 5–7 hari kerja',
    features: [
      'Landing page profesional 1 halaman / Template operasional siap pakai',
      'Desain responsif (HP & Laptop)',
      'Integrasi langsung ke tombol WhatsApp',
      'Panduan penggunaan lengkap',
      'Garansi perbaikan teknis 14 hari',
    ],
    cta: 'Pilih Paket Siap Pakai →',
    waMsg: 'Halo ARRIVAR Indonesia, saya tertarik dengan Paket Siap Pakai (Promo Mulai Rp 1,5 Jt). Boleh dibantu rinciannya?',
  },
  {
    tier: 'Paling Populer • Standar Bisnis',
    popular: true,
    name: 'Paket Standar Bisnis',
    desc: 'Pilihan terbaik untuk perusahaan yang ingin tampil kredibel sekaligus merapikan sistem operasional & HR.',
    startLabel: 'Mulai dari',
    oldPrice: 'Rp 7,5 Jt',
    saveBadge: 'Hemat 40%',
    price: 'Rp 4,5 Jt',
    note: 'Estimasi pengerjaan 14 hari kerja',
    features: [
      'Website Company Profile multi-halaman (Beranda, Layanan, Tentang Kami)',
      'Atau Sistem Operasional & HR (Absensi, Payroll & Laporan Otomatis)',
      'Optimasi kecepatan & SEO dasar Google',
      'Gratis setup domain & hosting tahun pertama*',
      'Training penggunaan tim + support 30 hari',
    ],
    cta: 'Pilih Paket Standar Bisnis →',
    waMsg: 'Halo ARRIVAR Indonesia, saya tertarik dengan Paket Standar Bisnis (Promo Mulai Rp 4,5 Jt). Bisa diskusi kebutuhan bisnis saya?',
  },
  {
    tier: 'Custom • Enterprise',
    popular: false,
    name: 'Paket Custom Sistem',
    desc: 'Untuk perusahaan dengan alur kerja khusus yang membutuhkan aplikasi web/mobile penuh & integrasi database.',
    startLabel: 'Mulai dari',
    oldPrice: 'Rp 18 Jt',
    saveBadge: 'Promo Kuota Terbatas',
    price: 'Rp 12 Jt+',
    note: 'Harga menyesuaikan kompleksitas fitur',
    features: [
      'Aplikasi Web / Mobile (Android & iOS) custom penuh',
      'Sistem HRIS, POS, atau Dashboard Operasional khusus',
      'Integrasi API, Payment Gateway & Database Cloud',
      'Desain UI/UX eksklusif + hak penuh source code',
      'Pendampingan implementasi & maintenance prioritas',
    ],
    cta: 'Diskusi Proyek Custom →',
    waMsg: 'Halo ARRIVAR Indonesia, saya membutuhkan Paket Custom Sistem (Mulai Rp 12 Jt+). Ingin menjadwalkan diskusi kebutuhan.',
  },
];

export default function Services() {
  useEffect(() => {
    window.scrollTo(0, 0);
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e, i) => {
          if (e.isIntersecting) {
            setTimeout(() => e.target.classList.add('visible'), i * 70);
            obs.unobserve(e.target);
          }
        });
      },
      { threshold: 0.06 }
    );
    document.querySelectorAll('.reveal').forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, []);

  return (
    <>
      <style>{BRAND_CSS}</style>
      <style>{css}</style>
<Helmet>
  <title>Jasa Pembuatan Website, Aplikasi &amp; Template Sistem Operasional | Arrivar.id</title>
  <meta
    name="description"
    content="Lihat live demo dan paket harga jasa pembuatan website, pembuatan aplikasi bisnis, template kerja HR & payroll, serta template sistem operasional dari Arrivar Indonesia."
  />
  <link rel="canonical" href="https://arrivar.id/services" />
</Helmet>

      <Navbar />

      {/* HERO 2 KOLOM — EYE-CATCHING */}
      <section className="svc-hero">
        <div className="svc-container">
          <div className="svc-hero-grid">
            <div>
              <div className="svc-hero-pill">
                <span />
                LAYANAN &amp; LIVE DEMO • ARRIVAR INDONESIA
              </div>
              <h1>
                Lihat Langsung Isinya.<br />
                <em>Pilih Paket yang Paling Pas.</em>
              </h1>
              <p className="svc-hero-sub">
                Kami tidak hanya bercerita lewat teks. Coba langsung simulasi interaktif website, sistem operasional HR, dan perhitungan efisiensi bisnis di bawah—lengkap dengan estimasi harga yang transparan.
              </p>
              <div className="svc-hero-actions">
                <a href="#harga" className="btn-primary">
                  Lihat Paket Harga →
                </a>
                <a
                  href={buildWaLink('Halo ARRIVAR Indonesia, saya ingin menanyakan layanan yang cocok untuk bisnis saya.')}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-outline"
                >
                  Tanya via WhatsApp
                </a>
              </div>
              <div className="svc-hero-jumps">
                <a href="#demo-web" className="svc-jump-link">01. Demo Web &amp; App</a>
                <a href="#demo-hr" className="svc-jump-link">02. Demo Sistem HR &amp; Ops</a>
                <a href="#demo-growth" className="svc-jump-link">03. Simulasi Profit</a>
              </div>
            </div>

            <div className="svc-hero-card">
              <div className="svc-hero-card-title">Ringkasan Transparansi Layanan</div>
              <div className="svc-hero-metrics">
                <div className="svc-hm-box">
                  <strong>Rp 1,5 Jt</strong>
                  <span>Paket Siap Pakai mulai dari</span>
                </div>
                <div className="svc-hm-box">
                  <strong>5 – 14 Hari</strong>
                  <span>Estimasi rilis paket standar</span>
                </div>
              </div>
              <div className="svc-brand-bar">
                <small>Dipercaya &amp; Digunakan dalam Ekosistem</small>
                <div className="svc-brand-pills">
                  <span className="svc-brand-pill">Teman HR</span>
                  <span className="svc-brand-pill">AbsensiKu</span>
                  <span className="svc-brand-pill">InvestGuard</span>
                  <span className="svc-brand-pill">Mitra UMKM &amp; B2B</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* INTERACTIVE SERVICE SHOWCASES + BRANDS */}
      <section className="showcase-section">
        <div className="svc-container">
          {SHOWCASES.map((item) => (
            <div
              id={item.id}
              key={item.id}
              className={`showcase-block reveal ${item.reverse ? 'reverse' : ''}`}
            >
              <div className="showcase-info">
                <span className="showcase-tag">{item.tag}</span>
                <h2 className="showcase-title">{item.title}</h2>
                <p className="showcase-desc">{item.desc}</p>

                <ul className="showcase-points">
                  {item.points.map((pt, idx) => (
                    <li key={idx}>{pt}</li>
                  ))}
                </ul>

                <div className="showcase-brands">
                  <small>Sudah digunakan oleh / bagian dari ekosistem:</small>
                  <div className="showcase-brand-list">
                    {item.brands.map((b, idx) => (
                      <span className="showcase-brand-chip" key={idx}>{b}</span>
                    ))}
                  </div>
                </div>

                <a
                  href={buildWaLink(item.waMsg)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary"
                >
                  {item.ctaLabel}
                </a>
              </div>

              <div className="showcase-demo">{item.demo}</div>
            </div>
          ))}
        </div>
      </section>

      {/* TRANSPARENT PRICING */}
      <section className="pricing-section" id="harga">
        <div className="svc-container">
          <div className="pricing-head">
            <div>
              <span className="section-eyebrow reveal">Transparansi Biaya</span>
              <h2 className="section-title reveal" style={{ marginBottom: 0 }}>
                Paket Harga Spesial <em>Untuk Bisnis Anda</em>
              </h2>
            </div>
            <p className="section-body reveal" style={{ margin: 0, maxWidth: 460 }}>
              Pilih dari paket siap pakai yang hemat, paket standar bisnis, atau sistem custom penuh sesuai kebutuhan perusahaan Anda.
            </p>
          </div>

          <div className="pricing-grid">
            {PACKAGES.map((pkg, idx) => (
              <div className={`price-card reveal ${pkg.popular ? 'popular' : ''}`} key={idx}>
                <span className="price-tier">{pkg.tier}</span>
                <div className="price-name">{pkg.name}</div>
                <p className="price-desc">{pkg.desc}</p>

<div className="price-amount-box">
                  <span className="price-start">{pkg.startLabel}</span>
                  {pkg.oldPrice && (
                    <div className="price-old-row">
                      <span className="price-old">{pkg.oldPrice}</span>
                      {pkg.saveBadge && <span className="price-save-badge">{pkg.saveBadge}</span>}
                    </div>
                  )}
                  <div className="price-amount">{pkg.price}</div>
                  <span className="price-note">{pkg.note}</span>
                </div>

                <ul className="price-list">
                  {pkg.features.map((f, i) => (
                    <li key={i}>{f}</li>
                  ))}
                </ul>

                <a
                  href={buildWaLink(pkg.waMsg)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="price-btn"
                >
                  {pkg.cta}
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FULL-WIDTH EXECUTIVE CTA BANNER */}
      <section className="svc-cta-wrap" id="kontak">
        <div className="svc-container">
          <div className="svc-banner reveal">
            <div>
              <span className="section-eyebrow">Butuh Rekomendasi Paket?</span>
              <h2>
                Ceritakan Target Anda, <em>Kami Bantu Pilihkan Solusinya</em>
              </h2>
              <p>
                Masih bingung apakah cukup pakai paket standar atau perlu sistem custom? Kirim pesan singkat lewat WhatsApp—kami bantu hitung estimasi paling efisien tanpa komitmen di awal.
              </p>
            </div>
            <div className="svc-banner-right">
              <div className="svc-banner-actions">
                <a
                  href={buildWaLink('Halo ARRIVAR Indonesia, saya ingin berkonsultasi mengenai paket layanan yang paling cocok untuk bisnis saya.')}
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
              <div className="svc-banner-micro">
                <span>●</span> Respon cepat (+62 851-4491-4866) • Bebas tanya-tanya dulu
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