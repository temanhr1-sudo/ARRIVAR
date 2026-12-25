import React, { useEffect } from 'react';
import { Helmet } from 'react-helmet-async';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import ScrollTop from '../components/ScrollTop';
import { BRAND_CSS } from '../styles/brand.css.js';

const SECTIONS = [
  {
    title: '1. Layanan Kami',
    body: 'ARRIVAR.id menyediakan layanan edukasi karir, penjualan produk digital (template, e-book), konsultasi B2B, inkubasi bisnis, serta platform alat finansial (seperti InvestGuard). Spesifikasi, harga, dan ketersediaan layanan dapat berubah sewaktu-waktu tanpa pemberitahuan sebelumnya.',
    alert: false,
  },
  {
    title: '2. Penafian Finansial (Financial Disclaimer)',
    body: 'PENTING: Segala bentuk informasi, modul pembelajaran, panduan investasi, dan proyeksi yang diberikan melalui platform ARRIVAR dan InvestGuard bersifat edukatif dan informasional. Kami bukan penasihat keuangan terdaftar. Informasi di platform ini tidak boleh dianggap sebagai rekomendasi untuk membeli, menjual, atau menahan instrumen investasi tertentu. Segala risiko yang timbul akibat keputusan investasi berada sepenuhnya di tangan Anda.',
    alert: true,
  },
  {
    title: '3. Hak Kekayaan Intelektual',
    body: 'Seluruh materi di situs ini, termasuk desain, teks, logo, grafis, kode perangkat lunak, template, dan video kursus, adalah milik PT ARRIVAR INDONESIA dan dilindungi oleh undang-undang hak cipta Republik Indonesia. Anda tidak diperkenankan menyalin, membagikan ulang secara komersial, atau menduplikasi karya kami tanpa izin tertulis.',
    alert: false,
  },
  {
    title: '4. Kebijakan Pengembalian Dana',
    body: 'Untuk pembelian produk digital (Template dan E-Book), seluruh penjualan bersifat final dan tidak dapat dikembalikan (non-refundable) karena sifat produk yang dapat langsung diunduh. Pengembalian dana untuk layanan konsultasi atau kelas tunduk pada syarat yang disepakati secara terpisah dalam kontrak kerja masing-masing program.',
    alert: false,
  },
  {
    title: '5. Batasan Tanggung Jawab',
    body: 'PT ARRIVAR INDONESIA tidak bertanggung jawab atas kerugian langsung, tidak langsung, insidental, atau konsekuensial yang timbul dari penggunaan atau ketidakmampuan untuk menggunakan layanan kami, termasuk kerugian finansial atau hilangnya peluang bisnis.',
    alert: false,
  },
  {
    title: '6. Hukum yang Berlaku',
    body: 'Syarat dan Ketentuan ini tunduk pada dan ditafsirkan sesuai dengan hukum Republik Indonesia. Segala perselisihan yang timbul akan diselesaikan melalui yurisdiksi pengadilan di Jakarta.',
    alert: false,
  },
];

export default function Legal() {
  useEffect(() => { window.scrollTo(0, 0); }, []);

  return (
    <>
      <style>{BRAND_CSS}</style>
      <Helmet>
        <title>Syarat & Ketentuan | ARRIVAR.id</title>
        <meta name="description" content="Syarat dan ketentuan layanan PT ARRIVAR INDONESIA serta disclaimer finansial." />
      </Helmet>

      <Navbar />

      <section className="page-hero">
        <div className="page-hero-inner">
          <span className="eyebrow">Dokumen Legal</span>
          <h1>Syarat &amp; <em>Ketentuan</em></h1>
          <div className="accent-bar center" />
          <p>Pembaruan Terakhir: 5 April 2026</p>
        </div>
      </section>

      <div className="legal-body">
        <p style={{ fontSize: '.92rem', lineHeight: 1.85, color: 'var(--slate)', marginBottom: '3rem' }}>
          Dengan mengakses dan menggunakan situs web <strong>ARRIVAR.id</strong> serta seluruh layanan di bawah naungan <strong>PT ARRIVAR INDONESIA</strong>, Anda menyetujui untuk terikat oleh Syarat dan Ketentuan berikut. Jika Anda tidak menyetujui sebagian atau seluruh syarat ini, Anda dilarang menggunakan layanan kami.
        </p>
        {SECTIONS.map((s, i) => (
          <div className={`legal-section${s.alert ? ' legal-alert' : ''}`} key={i}>
            <h2>{s.title}</h2>
            <p>{s.body}</p>
          </div>
        ))}
      </div>

      <Footer />
      <ScrollTop />
    </>
  );
}
