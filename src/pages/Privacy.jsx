import React, { useEffect } from 'react';
import { Helmet } from 'react-helmet-async';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import ScrollTop from '../components/ScrollTop';
import { BRAND_CSS } from '../styles/brand.css.js';

export default function Privacy() {
  useEffect(() => { window.scrollTo(0, 0); }, []);

  return (
    <>
      <style>{BRAND_CSS}</style>
      <Helmet>
        <title>Kebijakan Privasi | ARRIVAR.id</title>
        <meta name="description" content="Kebijakan privasi PT ARRIVAR INDONESIA menjelaskan bagaimana kami mengumpulkan, menggunakan, dan melindungi data pribadi Anda." />
      </Helmet>

      <Navbar />

      <section className="page-hero">
        <div className="page-hero-inner">
          <span className="eyebrow">Dokumen Legal</span>
          <h1>Kebijakan <em>Privasi</em></h1>
          <div className="accent-bar center" />
          <p>Pembaruan Terakhir: 5 April 2026</p>
        </div>
      </section>

      <div className="legal-body">
        <p style={{ fontSize: '.92rem', lineHeight: 1.85, color: 'var(--slate)', marginBottom: '3rem' }}>
          Selamat datang di <strong>ARRIVAR.id</strong>, platform yang dikelola oleh <strong>PT ARRIVAR INDONESIA</strong>. Kami sangat menghargai privasi Anda dan berkomitmen untuk melindungi data pribadi Anda. Kebijakan ini menjelaskan bagaimana kami mengumpulkan, menggunakan, menyimpan, dan membagikan informasi Anda saat menggunakan layanan kami.
        </p>

        <div className="legal-section">
          <h2>1. Informasi yang Kami Kumpulkan</h2>
          <p>Kami mengumpulkan informasi yang Anda berikan secara langsung, seperti saat mengisi formulir pemesanan, mendaftar keanggotaan Pro, atau mendaftar ke waitlist InvestGuard. Informasi ini meliputi:</p>
          <ul><li>Nama lengkap</li><li>Alamat email</li><li>Nomor WhatsApp / Telepon</li><li>Profesi atau pekerjaan</li><li>Data komunikasi saat menghubungi layanan pelanggan kami</li></ul>
        </div>

        <div className="legal-section">
          <h2>2. Penggunaan Informasi</h2>
          <p>Data pribadi Anda digunakan untuk tujuan berikut:</p>
          <ul>
            <li>Memproses transaksi dan penyediaan layanan (kelas, konsultasi, produk digital)</li>
            <li>Menghubungi Anda terkait pemesanan, jadwal konsultasi, atau pembaruan produk</li>
            <li>Mengirimkan informasi pemasaran atau penawaran khusus (Anda dapat berhenti berlangganan kapan saja)</li>
            <li>Meningkatkan kualitas layanan dan optimalisasi AI pada ekosistem kami</li>
          </ul>
        </div>

        <div className="legal-section">
          <h2>3. Keamanan Data</h2>
          <p>Kami menerapkan langkah-langkah keamanan teknis dan organisasional yang wajar untuk melindungi data pribadi Anda dari akses, penggunaan, atau pengungkapan yang tidak sah. Namun, tidak ada metode transmisi di internet yang 100% aman.</p>
        </div>

        <div className="legal-section">
          <h2>4. Berbagi Informasi dengan Pihak Ketiga</h2>
          <p>Kami <strong>tidak menjual, menyewakan, atau memperdagangkan</strong> data pribadi Anda kepada pihak ketiga. Kami hanya dapat membagikan data kepada mitra penyedia layanan (seperti payment gateway atau hosting) semata-mata untuk memfasilitasi operasi bisnis kami, di bawah perjanjian kerahasiaan yang ketat.</p>
        </div>

        <div className="legal-section">
          <h2>5. Hubungi Kami</h2>
          <p>Jika Anda memiliki pertanyaan atau ingin meminta penghapusan data dari sistem kami:</p>
          <div className="contact-block">
            <p><strong>Email:</strong> legal@arrivar.id<br/><strong>Perusahaan:</strong> PT ARRIVAR INDONESIA<br/><strong>Alamat:</strong> Jakarta, Indonesia</p>
          </div>
        </div>
      </div>

      <Footer />
      <ScrollTop />
    </>
  );
}
