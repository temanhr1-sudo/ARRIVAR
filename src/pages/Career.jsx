import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import ScrollTop from '../components/ScrollTop';
import { BRAND_CSS } from '../styles/brand.css.js';

const css = `
  /* NAVBAR */
  /* PAGE HERO */
  .page-hero{background:var(--navy);padding:10rem 4rem 6rem;text-align:center;position:relative;overflow:hidden;}
  .page-hero::before{content:'';position:absolute;inset:0;background-image:repeating-linear-gradient(0deg,transparent,transparent 59px,rgba(212,175,55,.04) 59px,rgba(212,175,55,.04) 60px),repeating-linear-gradient(90deg,transparent,transparent 59px,rgba(212,175,55,.04) 59px,rgba(212,175,55,.04) 60px);}
  .page-hero-inner{position:relative;z-index:1;max-width:780px;margin:0 auto;}
  .eyebrow{font-size:.68rem;font-weight:700;letter-spacing:.17em;text-transform:uppercase;color:var(--gold);margin-bottom:1rem;display:block;}
  .page-hero h1{font-size:clamp(2.2rem,4.5vw,3.8rem);font-weight:800;line-height:1.1;color:var(--white);letter-spacing:-.015em;margin-bottom:1.5rem;}
  .page-hero h1 em{color:var(--gold);font-style:normal;}
  .page-hero p{font-size:1rem;line-height:1.85;color:var(--slate-light);max-width:560px;margin:0 auto;}
  .accent-bar{width:48px;height:3px;background:linear-gradient(90deg,var(--gold),var(--gold-dim));border-radius:2px;margin:1.5rem auto;}
  /* UTILS */
  .section{padding:6rem 0;}.container{max-width:1200px;margin:0 auto;padding:0 4rem;}
  .section-title{font-size:clamp(1.8rem,3.5vw,2.75rem);font-weight:800;line-height:1.15;color:var(--navy);margin-bottom:1rem;}
  .section-title em{color:var(--gold);font-style:normal;}.section-title.light{color:var(--white);}
  .gold-bar{width:48px;height:3px;background:linear-gradient(90deg,var(--gold),var(--gold-dim));border-radius:2px;margin-bottom:1.5rem;}.gold-bar.center{margin-left:auto;margin-right:auto;}
  .reveal{opacity:0;transform:translateY(28px);transition:opacity .65s cubic-bezier(.4,0,.2,1),transform .65s cubic-bezier(.4,0,.2,1);}.reveal.visible{opacity:1;transform:none;}
  /* WHY JOIN */
  .why-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:2rem;}
  .why-card{background:var(--white);border:1px solid rgba(0,24,42,.07);border-radius:var(--radius-lg);padding:2.5rem 2rem;border-top:3px solid transparent;transition:transform var(--tr),box-shadow var(--tr),border-top-color var(--tr);}
  .why-card:hover{transform:translateY(-6px);box-shadow:0 24px 56px rgba(0,24,42,.1);border-top-color:var(--gold);}
  .why-icon{width:52px;height:52px;border-radius:var(--radius-md);background:var(--navy);display:flex;align-items:center;justify-content:center;margin-bottom:1.5rem;}
  .why-title{font-size:1.05rem;font-weight:700;color:var(--navy);margin-bottom:.65rem;}
  .why-
  /* PERKS */
  .perks-section{background:var(--navy);position:relative;overflow:hidden;}
  .perks-section::before{content:'';position:absolute;inset:0;background-image:repeating-linear-gradient(0deg,transparent,transparent 59px,rgba(212,175,55,.04) 59px,rgba(212,175,55,.04) 60px),repeating-linear-gradient(90deg,transparent,transparent 59px,rgba(212,175,55,.04) 59px,rgba(212,175,55,.04) 60px);}
  .perks-grid{display:grid;grid-template-columns:repeat(4,1fr);gap:1.5rem;position:relative;z-index:1;}
  .perk{border:1px solid rgba(212,175,55,.15);border-radius:var(--radius-md);padding:1.75rem 1.5rem;}
  .perk-num{font-size:2rem;font-weight:900;color:rgba(212,175,55,.2);line-height:1;margin-bottom:.75rem;}
  .perk-title{font-size:.88rem;font-weight:700;color:var(--white);margin-bottom:.45rem;}
  .perk-
  /* POSITIONS */
  .positions-section{background:var(--off-white);border-top:1px solid rgba(212,175,55,.12);border-bottom:1px solid rgba(212,175,55,.12);}
  .positions-list{display:flex;flex-direction:column;gap:1rem;max-width:860px;margin:0 auto;}
  .job-card{background:var(--white);border:1px solid rgba(0,24,42,.07);border-radius:var(--radius-md);padding:1.75rem 2rem;display:flex;justify-content:space-between;align-items:center;gap:1.5rem;flex-wrap:wrap;transition:border-color var(--tr),box-shadow var(--tr),transform var(--tr);}
  .job-card:hover{border-color:var(--gold);box-shadow:0 8px 28px rgba(0,24,42,.08);transform:translateX(4px);}
  .job-dept-badge{display:inline-block;font-size:.62rem;font-weight:700;letter-spacing:.08em;text-transform:uppercase;color:var(--gold);background:rgba(212,175,55,.1);padding:.25rem .75rem;border-radius:100px;border:1px solid rgba(212,175,55,.25);margin-bottom:.5rem;}
  .job-title{font-size:1rem;font-weight:700;color:var(--navy);margin-bottom:.35rem;}
  .job-meta{font-size:.75rem;color:var(--slate-light);font-weight:500;display:flex;align-items:center;gap:.5rem;flex-wrap:wrap;}
  .job-meta-dot{width:3px;height:3px;border-radius:50%;background:var(--slate-light);}
  .job-apply{display:inline-flex;align-items:center;background:var(--navy);color:var(--gold);padding:.6rem 1.4rem;border-radius:var(--radius-sm);text-decoration:none;font-weight:700;font-size:.74rem;letter-spacing:.07em;text-transform:uppercase;white-space:nowrap;transition:background var(--tr),color var(--tr);}
  .job-apply:hover{background:var(--gold);color:var(--navy);}
  /* OPEN APPLICATION */
  .open-app{background:var(--white);border:1.5px dashed rgba(212,175,55,.35);border-radius:var(--radius-lg);padding:3rem 2.5rem;text-align:center;margin-top:2rem;}
  .open-app-title{font-size:1.1rem;font-weight:700;color:var(--navy);margin-bottom:.6rem;}
  .open-app-
  .open-app a{color:var(--gold);font-weight:700;text-decoration:none;}
  .open-app a:hover{text-decoration:underline;}
  /* FOOTER */
  .fcol ul li a:hover,.fcol ul li a.active{color:var(--gold);}
  @media(max-width:960px){
    .container{padding:0 1.5rem;}.page-hero{padding:8rem 1.5rem 5rem;}
    .why-grid{grid-template-columns:1fr;}.perks-grid{grid-template-columns:repeat(2,1fr);}
    .job-card{flex-direction:column;align-items:flex-start;}
  }
  @media(max-width:600px){.perks-grid{grid-template-columns:1fr;}}
`;

const IcoRocket = () => (
  <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#D4AF37" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z"/>
    <path d="M12 15l-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z"/>
  </svg>
);
const IcoTeam = () => (
  <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#D4AF37" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/>
    <path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>
  </svg>
);
const IcoImpact = () => (
  <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#D4AF37" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="22 7 13.5 15.5 8.5 10.5 2 17"/><polyline points="16 7 22 7 22 13"/>
  </svg>
);

const WHY = [
  { icon: <IcoRocket />, title: 'Pertumbuhan Cepat', body: 'Lingkungan startup yang dinamis memungkinkan Anda belajar banyak hal dalam waktu singkat dan langsung memberi dampak pada produk nyata.' },
  { icon: <IcoTeam />, title: 'Budaya Kolaboratif', body: 'Tidak ada sekat antar departemen. Ide brilian bisa datang dari siapa saja dan kapan saja — dan kami selalu mendengarkan.' },
  { icon: <IcoImpact />, title: 'Misi yang Berarti', body: 'Setiap baris kode dan strategi yang Anda buat secara langsung membantu masyarakat Indonesia mencapai kebebasan finansial.' },
];

const PERKS = [
  { num: '01', title: 'Remote-Friendly', body: 'Fleksibilitas kerja dari mana saja untuk sebagian besar posisi.' },
  { num: '02', title: 'Learning Budget', body: 'Anggaran khusus untuk kursus, buku, dan konferensi industri.' },
  { num: '03', title: 'Equity & Bonus', body: 'Program insentif berbasis performa yang transparan dan kompetitif.' },
  { num: '04', title: 'Health Coverage', body: 'Asuransi kesehatan untuk karyawan tetap dan keluarga inti.' },
];

const JOBS = [
  { id:1, dept:'Marketing',  title:'Growth Marketing Lead',             type:'Full-time',  location:'Jakarta / Remote' },
  { id:2, dept:'Tech',       title:'Fullstack Developer (React / Node)', type:'Full-time',  location:'Jakarta / Hybrid' },
  { id:3, dept:'Education',  title:'Career Coach & Mentor',              type:'Part-time',  location:'Remote' },
  { id:4, dept:'Finance',    title:'Financial Content Strategist',       type:'Full-time',  location:'Remote' },
  { id:5, dept:'Design',     title:'UI/UX Designer',                     type:'Contract',   location:'Remote / Jakarta' },
];

export default function Career() {

  useEffect(() => {
    window.scrollTo(0, 0);
    const obs = new IntersectionObserver((entries) => entries.forEach((e, i) => {
      if (e.isIntersecting) { setTimeout(() => e.target.classList.add('visible'), i * 80); obs.unobserve(e.target); }
    }), { threshold: 0.07 });
    document.querySelectorAll('.reveal').forEach(el => obs.observe(el));
    return () => window.removeEventListener('scroll', handle);
  }, []);

  return (
    <>
      <style>{BRAND_CSS}</style>
      <style>{css}</style>
      <Helmet>
        <title>Karir & Peluang Bergabung | ARRIVAR.id</title>
        <meta name="description" content="Bergabunglah dengan tim ARRIVAR.id dan bantu kami membangun ekosistem karir serta finansial masa depan Indonesia." />
      </Helmet>

      {/* NAVBAR */}
      <Navbar />

      {/* PAGE HERO */}
      <section className="page-hero">
        <div className="page-hero-inner">
          <span className="eyebrow reveal">Work With Us</span>
          <h1 className="reveal">Bangun Masa Depan <em>Bersama Kami</em></h1>
          <div className="accent-bar reveal" />
          <p className="reveal">Kami mencari individu yang haus akan inovasi, memiliki empati tinggi, dan ingin memberikan dampak nyata bagi literasi finansial dan ekosistem karir Indonesia.</p>
        </div>
      </section>

      {/* WHY JOIN */}
      <section className="section" style={{background:'#fff'}}>
        <div className="container">
          <div style={{textAlign:'center',maxWidth:580,margin:'0 auto 4rem'}}>
            <span className="eyebrow reveal">Alasan Bergabung</span>
            <h2 className="section-title reveal">Mengapa <em>ARRIVAR?</em></h2>
            <div className="gold-bar center reveal" />
            <p style={{fontSize:'.93rem',lineHeight:1.85,color:'var(--slate)',margin:'0 auto'}} className="reveal">Kami bukan sekadar startup — kami membangun ekosistem yang akan mengubah cara Indonesia tumbuh secara profesional dan finansial.</p>
          </div>
          <div className="why-grid">
            {WHY.map((w, i) => (
              <div className="why-card reveal" key={i}>
                <div className="why-icon">{w.icon}</div>
                <div className="why-title">{w.title}</div>
                <p className="why-body">{w.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PERKS */}
      <section className="section perks-section">
        <div className="container">
          <div style={{textAlign:'center',maxWidth:520,margin:'0 auto 4rem',position:'relative',zIndex:1}}>
            <span className="eyebrow reveal">Yang Kami Tawarkan</span>
            <h2 className="section-title light reveal">Benefit &amp; <em>Fasilitas</em></h2>
            <div className="gold-bar center reveal" />
          </div>
          <div className="perks-grid">
            {PERKS.map(p => (
              <div className="perk reveal" key={p.num}>
                <div className="perk-num">{p.num}</div>
                <div className="perk-title">{p.title}</div>
                <div className="perk-body">{p.body}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* OPEN POSITIONS */}
      <section className="section positions-section">
        <div className="container">
          <div style={{textAlign:'center',maxWidth:580,margin:'0 auto 4rem'}}>
            <span className="eyebrow reveal">Posisi Terbuka</span>
            <h2 className="section-title reveal">Temukan <em>Peran yang Tepat</em></h2>
            <div className="gold-bar center reveal" />
            <p style={{fontSize:'.93rem',lineHeight:1.85,color:'var(--slate)',margin:'0 auto'}} className="reveal">Semua posisi menyambut individu yang bersemangat untuk belajar dan tumbuh bersama ARRIVAR.</p>
          </div>

          <div className="positions-list">
            {JOBS.map(job => (
              <div className="job-card reveal" key={job.id}>
                <div>
                  <span className="job-dept-badge">{job.dept}</span>
                  <div className="job-title">{job.title}</div>
                  <div className="job-meta">
                    <span>{job.type}</span>
                    <span className="job-meta-dot" />
                    <span>{job.location}</span>
                  </div>
                </div>
                <a href="mailto:karir@arrivar.id" className="job-apply">Lamar Sekarang →</a>
              </div>
            ))}
          </div>

          <div className="open-app reveal">
            <div className="open-app-title">Tidak menemukan posisi yang cocok?</div>
            <p className="open-app-body">Kami selalu terbuka untuk talenta luar biasa. Kirimkan CV dan portofolio Anda beserta posisi yang ingin Anda lamar.</p>
            <a href="mailto:karir@arrivar.id">karir@arrivar.id →</a>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <Footer />
      <ScrollTop />
    </>
  );
}