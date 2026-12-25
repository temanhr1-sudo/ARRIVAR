import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import ScrollTop from '../components/ScrollTop';
import { BRAND_CSS } from '../styles/brand.css.js';
import { supabase } from '../supabaseClient';

const WA_NUMBER = '6285144914866';

const buildWaLink = (message) =>
  `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(message)}`;

// ─── FALLBACK DATA (ditampilkan kalau Supabase belum terkoneksi) ───────────────
const FALLBACK_PRODUCTS = [
  { id: 1, emoji: '📊', category: 'Produk Digital', name: 'Template Keuangan Bisnis Pro', description: 'Laporan laba rugi, neraca, arus kas, dan dashboard KPI otomatis dalam satu file Excel siap pakai.', price: 'Rp 149.000' },
  { id: 2, emoji: '💼', category: 'Produk Digital', name: 'Template HR & Payroll', description: 'Sistem penggajian, absensi, slip gaji otomatis, dan rekapitulasi THR untuk bisnis skala UKM hingga korporat.', price: 'Rp 129.000' },
  { id: 3, emoji: '📈', category: 'Produk Digital', name: 'Dashboard Analitik Penjualan', description: 'Visualisasi data penjualan real-time dengan grafik interaktif, target vs aktual, dan proyeksi otomatis.', price: 'Rp 99.000' },
  { id: 4, emoji: '🚀', category: 'Produk Digital', name: 'Template Business Plan', description: 'Kerangka business plan lengkap + financial projection 5 tahun yang siap dipresentasikan ke investor.', price: 'Rp 179.000' },
  { id: 5, emoji: '🎓', category: 'Kelas', name: 'Bootcamp Excel for Business', description: 'Kuasai Excel dari level dasar hingga mahir — pivot table, VLOOKUP, macro, dan dashboard dalam 4 minggu.', price: 'Rp 499.000' },
  { id: 6, emoji: '💡', category: 'Kelas', name: 'Personal Finance Mastery', description: 'Belajar mengatur keuangan pribadi, strategi investasi, dan membangun aset menuju kebebasan finansial.', price: 'Rp 349.000' },
];

const css = `
  /* PAGE HERO — seragam dengan Home.jsx & Services.jsx */
  .page-hero {
    background: linear-gradient(135deg, #0A2342 0%, #11325C 48%, #071932 100%);
    padding: 9.5rem 4rem 5rem;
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
    max-width: 760px;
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
    margin-bottom: 1.35rem;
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
    font-size: clamp(2.15rem, 4.2vw, 3.4rem);
    font-weight: 800;
    line-height: 1.15;
    color: var(--white);
    letter-spacing: -0.02em;
    margin: 0 0 1.2rem;
  }
  .page-hero h1 em {
    color: var(--gold);
    font-style: normal;
  }
  .page-hero p {
    font-size: 0.96rem;
    line-height: 1.78;
    color: var(--slate-light);
    max-width: 580px;
    margin: 0 auto;
  }

  /* CATALOG BODY */
  .catalog-body {
    max-width: 1240px;
    margin: 0 auto;
    padding: 4.5rem 2.5rem 6rem;
  }

  /* TRUST STRIP */
  .catalog-trust {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 1rem;
    margin-bottom: 3rem;
  }
  .trust-item {
    display: flex;
    align-items: center;
    gap: 0.85rem;
    background: var(--white);
    border: 1px solid rgba(0, 17, 40, 0.07);
    border-radius: var(--radius-md);
    padding: 1rem 1.25rem;
  }
  .trust-ico {
    width: 38px;
    height: 38px;
    border-radius: 10px;
    background: rgba(212, 175, 55, 0.12);
    color: var(--gold-dim);
    display: flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
  }
  .trust-item strong {
    display: block;
    font-size: 0.82rem;
    font-weight: 700;
    color: var(--navy);
  }
  .trust-item span {
    font-size: 0.74rem;
    color: var(--slate);
  }

  /* SEARCH + FILTER */
  .catalog-controls {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 1.35rem;
    margin-bottom: 3rem;
  }
  .search-wrap {
    position: relative;
    width: 100%;
    max-width: 540px;
  }
  .search-icon {
    position: absolute;
    left: 1.2rem;
    top: 50%;
    transform: translateY(-50%);
    color: var(--slate-light);
    display: flex;
    align-items: center;
  }
  .search-input {
    width: 100%;
    padding: 0.92rem 1.2rem 0.92rem 3rem;
    border-radius: 100px;
    border: 1.5px solid rgba(0, 24, 42, 0.12);
    background: var(--white);
    font-family: var(--ff);
    font-size: 0.9rem;
    color: var(--navy);
    outline: none;
    transition: border-color var(--tr), box-shadow var(--tr);
  }
  .search-input:focus {
    border-color: var(--gold);
    box-shadow: 0 0 0 4px rgba(212, 175, 55, 0.14);
  }
  .search-input::placeholder {
    color: var(--slate-light);
  }
  .filter-pills {
    display: flex;
    gap: 0.65rem;
    flex-wrap: wrap;
    justify-content: center;
  }
  .filter-pill {
    padding: 0.5rem 1.3rem;
    border-radius: 100px;
    border: 1.5px solid rgba(0, 24, 42, 0.12);
    background: var(--white);
    font-family: var(--ff);
    font-size: 0.76rem;
    font-weight: 600;
    color: var(--slate);
    cursor: pointer;
    transition: all var(--tr);
  }
  .filter-pill:hover {
    border-color: var(--gold);
    color: var(--navy);
  }
  .filter-pill.active {
    background: var(--navy);
    border-color: var(--navy);
    color: var(--gold);
    box-shadow: 0 6px 18px rgba(0, 17, 40, 0.16);
  }

  /* LOADING STATE */
  .loading-state {
    text-align: center;
    padding: 5.5rem 2rem;
  }
  .loading-spinner {
    width: 42px;
    height: 42px;
    border: 3px solid rgba(212, 175, 55, 0.2);
    border-top-color: var(--gold);
    border-radius: 50%;
    animation: spin 0.8s linear infinite;
    margin: 0 auto 1.25rem;
  }
  @keyframes spin {
    to { transform: rotate(360deg); }
  }
  .loading-text {
    font-size: 0.9rem;
    font-weight: 600;
    color: var(--slate);
  }

  /* ERROR BANNER */
  .error-banner {
    background: rgba(212, 175, 55, 0.08);
    border: 1px solid rgba(212, 175, 55, 0.28);
    border-left: 4px solid var(--gold);
    border-radius: var(--radius-md);
    padding: 1.2rem 1.5rem;
    margin-bottom: 2.5rem;
    display: flex;
    align-items: flex-start;
    gap: 1rem;
  }
  .error-banner-icon {
    font-size: 1.15rem;
    flex-shrink: 0;
    margin-top: 0.1rem;
  }
  .error-banner-title {
    font-size: 0.84rem;
    font-weight: 700;
    color: var(--navy);
    margin-bottom: 0.25rem;
  }
  .error-banner-body {
    font-size: 0.8rem;
    line-height: 1.65;
    color: var(--slate);
  }
  .error-banner-body code {
    background: rgba(0, 24, 42, 0.07);
    padding: 0.12rem 0.4rem;
    border-radius: 4px;
    font-size: 0.74rem;
    font-family: monospace;
  }

  /* PRODUCTS GRID */
  .products-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(310px, 1fr));
    gap: 1.75rem;
  }
  .product-card {
    background: var(--white);
    border-radius: var(--radius-lg);
    border: 1px solid rgba(0, 24, 42, 0.08);
    overflow: hidden;
    display: flex;
    flex-direction: column;
    transition: transform 0.35s cubic-bezier(0.22, 1, 0.36, 1), box-shadow 0.35s ease, border-color 0.35s ease;
  }
  .product-card:hover {
    transform: translateY(-7px);
    box-shadow: 0 24px 56px rgba(0, 24, 42, 0.12);
    border-color: rgba(212, 175, 55, 0.5);
  }
  .product-thumb {
    height: 158px;
    background: linear-gradient(145deg, #0A2342 0%, #071932 100%);
    display: flex;
    align-items: center;
    justify-content: center;
    position: relative;
    overflow: hidden;
  }
  .product-thumb::before {
    content: '';
    position: absolute;
    inset: 0;
    background: radial-gradient(circle at 50% 50%, rgba(212, 175, 55, 0.16), transparent 68%);
  }
  .product-thumb::after {
    content: '';
    position: absolute;
    inset: 0;
    opacity: 0.06;
    background-image:
      linear-gradient(var(--gold) 1px, transparent 1px),
      linear-gradient(90deg, var(--gold) 1px, transparent 1px);
    background-size: 28px 28px;
  }
  .product-thumb-ico {
    position: relative;
    z-index: 1;
    transition: transform 0.35s ease;
  }
  .product-card:hover .product-thumb-ico {
    transform: scale(1.08);
  }
  .product-thumb-badge {
    position: absolute;
    top: 0.85rem;
    right: 0.85rem;
    z-index: 2;
    font-size: 0.62rem;
    font-weight: 700;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    color: var(--gold);
    background: rgba(9, 21, 41, 0.72);
    backdrop-filter: blur(6px);
    padding: 0.28rem 0.78rem;
    border-radius: 100px;
    border: 1px solid rgba(212, 175, 55, 0.32);
  }
  .product-info {
    padding: 1.5rem 1.6rem 1.6rem;
    display: flex;
    flex-direction: column;
    flex: 1;
  }
  .product-cat {
    font-size: 0.64rem;
    font-weight: 700;
    letter-spacing: 0.12em;
    text-transform: uppercase;
    color: var(--gold-dim);
    margin-bottom: 0.45rem;
    display: block;
  }
  .product-name {
    font-size: 1.06rem;
    font-weight: 700;
    color: var(--navy);
    margin-bottom: 0.6rem;
    line-height: 1.35;
  }
  .product-desc {
    font-size: 0.83rem;
    line-height: 1.7;
    color: var(--slate);
    margin-bottom: 1.35rem;
    flex: 1;
  }
  .product-meta-note {
    font-size: 0.72rem;
    font-weight: 600;
    color: #15803D;
    background: rgba(34, 197, 94, 0.09);
    border: 1px solid rgba(34, 197, 94, 0.2);
    padding: 0.32rem 0.7rem;
    border-radius: 6px;
    display: inline-flex;
    align-items: center;
    gap: 0.4rem;
    margin-bottom: 1.25rem;
    width: fit-content;
  }
  .product-footer {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 1rem;
    padding-top: 1.15rem;
    border-top: 1px solid rgba(0, 17, 40, 0.08);
    margin-top: auto;
  }
  .product-price-wrap small {
    display: block;
    font-size: 0.65rem;
    color: var(--slate-light);
    font-weight: 600;
    text-transform: uppercase;
    letter-spacing: 0.05em;
  }
  .product-price {
    font-size: 1.15rem;
    font-weight: 800;
    color: var(--navy);
  }
  .product-btn {
    background: var(--gold);
    color: #091529;
    border: none;
    padding: 0.68rem 1.25rem;
    border-radius: var(--radius-sm);
    cursor: pointer;
    font-weight: 700;
    font-size: 0.74rem;
    font-family: var(--ff);
    letter-spacing: 0.06em;
    text-transform: uppercase;
    white-space: nowrap;
    transition: background var(--tr), transform var(--tr), box-shadow var(--tr);
  }
  .product-btn:hover {
    background: var(--gold-light);
    transform: translateY(-2px);
    box-shadow: 0 8px 18px rgba(212, 175, 55, 0.3);
  }

  /* CUSTOM REQUEST BAND */
  .catalog-custom-band {
    margin-top: 4.5rem;
    background: linear-gradient(135deg, #0A2342 0%, #11325C 55%, #071932 100%);
    border: 1px solid rgba(212, 175, 55, 0.28);
    border-radius: var(--radius-lg);
    padding: 2.75rem 3rem;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 2rem;
    flex-wrap: wrap;
  }
  .catalog-custom-band h3 {
    font-size: 1.35rem;
    font-weight: 800;
    color: var(--white);
    margin-bottom: 0.45rem;
  }
  .catalog-custom-band p {
    font-size: 0.88rem;
    color: var(--slate-light);
    max-width: 560px;
    line-height: 1.7;
  }

  /* EMPTY STATE */
  .empty-state {
    text-align: center;
    padding: 4.5rem 2rem;
    background: var(--white);
    border-radius: var(--radius-lg);
    border: 1px solid rgba(0, 17, 40, 0.07);
  }
  .empty-icon {
    font-size: 2.75rem;
    margin-bottom: 0.85rem;
  }
  .empty-title {
    font-size: 1.1rem;
    font-weight: 700;
    color: var(--navy);
    margin-bottom: 0.4rem;
  }
  .empty-body {
    font-size: 0.86rem;
    color: var(--slate);
    margin-bottom: 1.5rem;
  }

  /* ── MODAL CHECKOUT ── */
  .modal-overlay {
    position: fixed;
    inset: 0;
    background: rgba(5, 14, 28, 0.82);
    backdrop-filter: blur(6px);
    display: flex;
    align-items: center;
    justify-content: center;
    z-index: 1000;
    padding: 1rem;
  }
  .modal-box {
    background: var(--white);
    border-radius: var(--radius-lg);
    padding: 2.35rem 2.25rem;
    max-width: 460px;
    width: 100%;
    position: relative;
    max-height: 92vh;
    overflow-y: auto;
    box-shadow: 0 30px 70px rgba(0, 8, 22, 0.45);
  }
  .modal-close {
    position: absolute;
    top: 1rem;
    right: 1rem;
    background: var(--off-white);
    border: none;
    width: 34px;
    height: 34px;
    border-radius: 50%;
    font-size: 1rem;
    cursor: pointer;
    color: var(--slate);
    display: flex;
    align-items: center;
    justify-content: center;
    transition: background var(--tr), color var(--tr);
  }
  .modal-close:hover {
    background: rgba(212, 175, 55, 0.18);
    color: var(--navy);
  }

  /* Stepper */
  .modal-steps {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 0.5rem;
    margin-bottom: 1.4rem;
  }
  .modal-step-dot {
    font-size: 0.64rem;
    font-weight: 700;
    padding: 0.25rem 0.65rem;
    border-radius: 100px;
    background: var(--off-white);
    color: var(--slate-light);
  }
  .modal-step-dot.active {
    background: var(--navy);
    color: var(--gold);
  }
  .modal-step-dot.done {
    background: rgba(34, 197, 94, 0.14);
    color: #15803D;
  }

  .modal-eyebrow {
    font-size: 0.64rem;
    font-weight: 700;
    letter-spacing: 0.12em;
    text-transform: uppercase;
    color: var(--gold-dim);
    margin-bottom: 0.4rem;
    text-align: center;
  }
  .modal-title {
    font-size: 1.38rem;
    font-weight: 800;
    color: var(--navy);
    margin-bottom: 0.75rem;
    text-align: center;
    line-height: 1.25;
  }
  .modal-price-badge {
    display: inline-block;
    background: var(--off-white);
    border: 1px solid rgba(0, 24, 42, 0.1);
    padding: 0.42rem 1.35rem;
    border-radius: 100px;
    font-weight: 800;
    color: var(--navy);
    font-size: 1rem;
    margin-bottom: 1.35rem;
  }
  .modal-divider {
    height: 1px;
    background: rgba(0, 24, 42, 0.08);
    margin: 1.15rem 0 1.35rem;
  }
  .modal-feedback {
    padding: 0.75rem 1rem;
    border-radius: var(--radius-sm);
    font-size: 0.8rem;
    font-weight: 600;
    margin-bottom: 1.1rem;
    line-height: 1.5;
  }
  .modal-feedback.error {
    background: #FEF2F2;
    border: 1px solid #FECACA;
    color: #B91C1C;
  }
  .modal-feedback.success {
    background: #F0FDF4;
    border: 1px solid #BBF7D0;
    color: #15803D;
  }
  .modal-feedback.info {
    background: #FFFBEB;
    border: 1px solid #FDE68A;
    color: #92400E;
  }
  .form-label {
    display: block;
    font-size: 0.7rem;
    font-weight: 700;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    color: var(--slate);
    margin-bottom: 0.45rem;
  }
  .form-input {
    width: 100%;
    padding: 0.82rem 1rem;
    border: 1.5px solid rgba(0, 24, 42, 0.12);
    border-radius: var(--radius-sm);
    font-family: var(--ff);
    font-size: 0.88rem;
    color: var(--navy);
    outline: none;
    transition: border-color var(--tr), box-shadow var(--tr);
    margin-bottom: 1rem;
  }
  .form-input:focus {
    border-color: var(--gold);
    box-shadow: 0 0 0 3px rgba(212, 175, 55, 0.14);
  }
  .form-input::placeholder {
    color: var(--slate-light);
  }
  .modal-btn-primary {
    width: 100%;
    background: var(--gold);
    color: #091529;
    border: none;
    padding: 1rem;
    border-radius: var(--radius-sm);
    font-weight: 800;
    font-size: 0.84rem;
    letter-spacing: 0.07em;
    text-transform: uppercase;
    cursor: pointer;
    font-family: var(--ff);
    transition: background var(--tr), opacity var(--tr);
  }
  .modal-btn-primary:hover {
    background: var(--gold-light);
  }
  .modal-btn-primary:disabled {
    opacity: 0.6;
    cursor: not-allowed;
  }
  .modal-btn-ghost {
    width: 100%;
    background: transparent;
    color: var(--slate);
    border: none;
    padding: 0.7rem;
    cursor: pointer;
    font-size: 0.8rem;
    font-weight: 600;
    font-family: var(--ff);
    margin-top: 0.4rem;
  }
  .modal-btn-ghost:hover {
    color: var(--navy);
  }
  .modal-wa-help {
    display: block;
    text-align: center;
    margin-top: 0.75rem;
    font-size: 0.76rem;
    font-weight: 600;
    color: var(--slate);
    text-decoration: none;
  }
  .modal-wa-help strong {
    color: var(--navy);
    text-decoration: underline;
  }

  /* QRIS BOX */
  .qris-box {
    background: var(--off-white);
    border: 1px solid rgba(0, 24, 42, 0.1);
    border-radius: var(--radius-md);
    padding: 1.5rem;
    text-align: center;
    margin-bottom: 1.35rem;
  }
  .qris-label {
    font-size: 0.68rem;
    font-weight: 700;
    letter-spacing: 0.1em;
    text-transform: uppercase;
    color: var(--slate);
    margin-bottom: 0.9rem;
  }
  .qris-img {
    width: 185px;
    height: 185px;
    object-fit: contain;
    border-radius: var(--radius-md);
    border: 1px solid rgba(0, 24, 42, 0.1);
    background: var(--white);
  }
  .qris-name {
    font-size: 0.82rem;
    font-weight: 600;
    color: var(--navy);
    margin-top: 0.75rem;
  }
  .total-display {
    text-align: center;
    margin-bottom: 1.25rem;
  }
  .total-label {
    font-size: 0.7rem;
    font-weight: 700;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    color: var(--slate);
    margin-bottom: 0.25rem;
  }
  .total-amount {
    font-size: 1.9rem;
    font-weight: 900;
    color: var(--navy);
  }

  /* WAITING STATE */
  .waiting-box {
    text-align: center;
    padding: 0.5rem 0;
  }
  .waiting-icon {
    width: 68px;
    height: 68px;
    border-radius: 50%;
    background: var(--off-white);
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 1.75rem;
    margin: 0 auto 1.25rem;
    border: 1px solid rgba(0, 24, 42, 0.08);
  }
  .waiting-title {
    font-size: 1.3rem;
    font-weight: 800;
    color: var(--navy);
    margin-bottom: 0.55rem;
  }
  .waiting-body {
    font-size: 0.84rem;
    line-height: 1.7;
    color: var(--slate);
    margin-bottom: 1.5rem;
  }
  .modal-btn-dark {
    width: 100%;
    background: var(--navy);
    color: var(--gold);
    border: none;
    padding: 1rem;
    border-radius: var(--radius-sm);
    font-weight: 800;
    font-size: 0.84rem;
    letter-spacing: 0.07em;
    text-transform: uppercase;
    cursor: pointer;
    font-family: var(--ff);
    margin-bottom: 0.6rem;
    transition: opacity var(--tr);
  }
  .modal-btn-dark:disabled {
    opacity: 0.6;
    cursor: not-allowed;
  }

  @media (max-width: 960px) {
    .page-hero { padding: 8rem 1.5rem 4rem; }
    .catalog-body { padding: 3rem 1.5rem 5rem; }
    .catalog-trust { grid-template-columns: 1fr; }
    .catalog-custom-band { padding: 2rem 1.5rem; }
  }
  @media (max-width: 600px) {
    .products-grid { grid-template-columns: 1fr; }
    .modal-box { padding: 1.85rem 1.35rem; }
  }
`;

const SVG_ICONS = {
  '📈': (size = 56, c = '#D4AF37') => <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="22 7 13.5 15.5 8.5 10.5 2 17" /><polyline points="16 7 22 7 22 13" /></svg>,
  '💰': (size = 56, c = '#D4AF37') => <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" /><path d="M8 11l3 3 5-5" /></svg>,
  '🚀': (size = 56, c = '#D4AF37') => <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z" /><path d="M12 15l-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z" /></svg>,
  '📖': (size = 56, c = '#D4AF37') => <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" /><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" /></svg>,
  '💼': (size = 56, c = '#D4AF37') => <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="7" width="20" height="14" rx="2" /><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" /></svg>,
  '🏢': (size = 56, c = '#D4AF37') => <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><rect x="4" y="2" width="16" height="20" rx="2" /><path d="M9 22v-4h6v4" /><path d="M8 6h.01" /><path d="M16 6h.01" /><path d="M12 6h.01" /><path d="M12 10h.01" /><path d="M12 14h.01" /></svg>,
  '💡': (size = 56, c = '#D4AF37') => <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.9 1.2 1.5 1.5 2.5" /><path d="M9 18h6" /><path d="M10 22h4" /></svg>,
  '🛠️': (size = 56, c = '#D4AF37') => <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" /></svg>,
  '🎓': (size = 56, c = '#D4AF37') => <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M22 10v6M2 10l10-5 10 5-10 5z" /><path d="M6 12v5c3 3 9 3 12 0v-5" /></svg>,
  '🖥️': (size = 56, c = '#D4AF37') => <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="3" width="20" height="14" rx="2" /><line x1="8" y1="21" x2="16" y2="21" /><line x1="12" y1="17" x2="12" y2="21" /></svg>,
  '📊': (size = 56, c = '#D4AF37') => <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="20" x2="18" y2="10" /><line x1="12" y1="20" x2="12" y2="4" /><line x1="6" y1="20" x2="6" y2="14" /></svg>,
};
const getIcon = (emoji, size = 56) => (SVG_ICONS[emoji] || SVG_ICONS['📊'])(size);

const FILTERS = ['Semua', 'Produk Digital', 'Kelas', 'Jasa'];

export default function Catalog() {
  const [products, setProducts]         = useState([]);
  const [searchQuery, setSearchQuery]   = useState('');
  const [activeFilter, setActiveFilter] = useState('Semua');
  const [loading, setLoading]           = useState(true);
  const [dbError, setDbError]           = useState(null);

  // Modal / payment flow
  const [isModalOpen, setIsModalOpen]   = useState(false);
  const [modalData, setModalData]       = useState({ id: null, name: '', emoji: '', price: '', category: '' });
  const [paymentStep, setPaymentStep]   = useState(0);
  const [orderId, setOrderId]           = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isConfirming, setIsConfirming] = useState(false);
  const [isChecking, setIsChecking]     = useState(false);
  const [feedback, setFeedback]         = useState({ type: '', text: '' });
  const [formName, setFormName]         = useState('');
  const [formPhone, setFormPhone]       = useState('');
  const [formEmail, setFormEmail]       = useState('');

  useEffect(() => {
    window.scrollTo(0, 0);
    fetchProducts();
  }, []);

  // ── Fetch dengan graceful fallback ────────────────────────────────────────
  async function fetchProducts() {
    setLoading(true);
    setDbError(null);
    try {
      const { data, error } = await supabase.from('products').select('*');
      if (error) throw error;
      setProducts(data && data.length > 0 ? data : FALLBACK_PRODUCTS);
      if (!data || data.length === 0) setDbError('empty');
    } catch (err) {
      console.warn('[Catalog] Supabase error — tampilkan fallback data:', err.message);
      setProducts(FALLBACK_PRODUCTS);
      setDbError(err.message || 'connection');
    }
    setLoading(false);
  }

  // ── Payment helpers ───────────────────────────────────────────────────────
  const openModal = (p) => {
    setModalData({ id: p.id, name: p.name, emoji: p.emoji, price: p.price, category: p.category });
    setPaymentStep(0);
    setOrderId(null);
    setFeedback({ type: '', text: '' });
    setFormName('');
    setFormPhone('');
    setFormEmail('');
    setIsModalOpen(true);
  };

  const submitForm = async () => {
    setFeedback({ type: '', text: '' });
    if (!formName.trim() || !formPhone.trim() || !formEmail.trim()) {
      setFeedback({ type: 'error', text: 'Mohon lengkapi nama, nomor WhatsApp, dan alamat email terlebih dahulu.' });
      return;
    }
    setIsSubmitting(true);
    try {
      const { data, error } = await supabase.from('orders').insert([{
        customer_name: formName.trim(),
        customer_phone: formPhone.trim(),
        customer_email: formEmail.trim(),
        product_name: modalData.name,
        category: modalData.category,
        status: 'pending_payment'
      }]).select();
      if (error) throw error;
      if (data && data[0]) setOrderId(data[0].id);
      setPaymentStep(1);
    } catch (err) {
      setFeedback({ type: 'error', text: 'Gagal menyimpan pesanan. Silakan coba lagi atau hubungi kami via WhatsApp.' });
    }
    setIsSubmitting(false);
  };

  const handleConfirmPayment = async () => {
    setFeedback({ type: '', text: '' });
    setIsConfirming(true);
    try {
      const botToken = import.meta.env.VITE_TG_BOT_TOKEN;
      const chatId   = import.meta.env.VITE_TG_CHAT_ID;
      if (!botToken || !chatId) {
        setFeedback({ type: 'error', text: 'Konfigurasi notifikasi belum aktif. Silakan konfirmasi langsung via WhatsApp di bawah.' });
        setIsConfirming(false);
        return;
      }
      const text = `🚨 <b>PEMBELIAN BARU</b>\n\n📦 <b>${modalData.name}</b>\n👤 ${formName}\n📱 ${formPhone}\n📧 ${formEmail}\n💰 ${modalData.price}\n🆔 <code>${orderId}</code>`;
      const res = await fetch(`https://api.telegram.org/bot${botToken}/sendMessage`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          chat_id: chatId,
          text,
          parse_mode: 'HTML',
          reply_markup: {
            inline_keyboard: [[{ text: `✅ APPROVE ORDER ${orderId}`, callback_data: `APPROVE_ORDER_${orderId}` }]]
          }
        })
      });
      if (!res.ok) throw new Error((await res.json()).description);
      setPaymentStep(2);
    } catch (err) {
      setFeedback({ type: 'error', text: 'Gagal mengirim konfirmasi otomatis: ' + err.message });
    }
    setIsConfirming(false);
  };

  const checkApprovalStatus = async () => {
    setFeedback({ type: '', text: '' });
    setIsChecking(true);
    try {
      const { data: dbOrder } = await supabase
        .from('orders')
        .select('status,customer_name,customer_email,product_name')
        .eq('id', orderId)
        .single();
      if (dbOrder?.status === 'approved') {
        const { data: prod } = await supabase
          .from('products')
          .select('access_link')
          .eq('name', dbOrder.product_name)
          .single();
        await fetch('/api/sendEmail', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            to_email: dbOrder.customer_email,
            to_name: dbOrder.customer_name,
            product_name: dbOrder.product_name,
            access_link: prod?.access_link || 'Cek dashboard'
          })
        });
        setFeedback({ type: 'success', text: 'Pembayaran terkonfirmasi! Akses produk sudah dikirim ke email Anda.' });
      } else {
        setFeedback({ type: 'info', text: 'Admin masih mengecek mutasi masuk. Coba klik lagi beberapa saat lagi.' });
      }
    } catch (err) {
      console.error(err);
      setFeedback({ type: 'error', text: 'Gagal memeriksa status. Coba lagi atau hubungi WhatsApp kami.' });
    }
    setIsChecking(false);
  };

  const filtered = products.filter(p => {
    const q = searchQuery.toLowerCase().trim();
    const matchQuery =
      !q ||
      p.name?.toLowerCase().includes(q) ||
      p.description?.toLowerCase().includes(q) ||
      p.category?.toLowerCase().includes(q);
    return matchQuery && (activeFilter === 'Semua' || p.category === activeFilter);
  });

  return (
    <>
      <style>{BRAND_CSS}</style>
      <style>{css}</style>
      <Helmet>
        <title>Katalog Produk Digital, Template Operasional &amp; Kelas | ARRIVAR.id</title>
        <meta
          name="description"
          content="Template Excel operasional, sistem HR & payroll, kelas online, dan tools bisnis siap pakai dari ARRIVAR Indonesia."
        />
      </Helmet>

      {/* NAVBAR */}
      <Navbar />

      {/* PAGE HERO */}
      <section className="page-hero">
        <div className="page-hero-inner">
          <div className="page-hero-pill">
            <span />
            PRODUK SIAP PAKAI • ARRIVAR INDONESIA
          </div>
          <h1>
            Katalog <em>Sistem &amp; Produk Digital</em>
          </h1>
          <p>
            Template operasional kerja, sistem HR &amp; payroll, laporan keuangan otomatis, hingga kelas praktis yang langsung bisa dipakai untuk merapikan bisnis dan karier Anda.
          </p>
        </div>
      </section>

      {/* CATALOG BODY */}
      <div className="catalog-body">
        {/* TRUST STRIP */}
        <div className="catalog-trust">
          <div className="trust-item">
            <div className="trust-ico">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" /></svg>
            </div>
            <div>
              <strong>Langsung Siap Pakai</strong>
              <span>File terstruktur rapi + panduan penggunaan</span>
            </div>
          </div>
          <div className="trust-item">
            <div className="trust-ico">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="11" width="18" height="11" rx="2" ry="2" /><path d="M7 11V7a5 5 0 0 1 10 0v4" /></svg>
            </div>
            <div>
              <strong>Pembayaran QRIS Praktis</strong>
              <span>Verifikasi cepat &amp; akses dikirim ke email</span>
            </div>
          </div>
          <div className="trust-item">
            <div className="trust-ico">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" /></svg>
            </div>
            <div>
              <strong>Dukungan via WhatsApp</strong>
              <span>Bingung pilih produk? Tanya tim kami dulu</span>
            </div>
          </div>
        </div>

        {/* SEARCH + FILTER */}
        <div className="catalog-controls">
          <div className="search-wrap">
            <span className="search-icon">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8" /><line x1="21" y1="21" x2="16.65" y2="16.65" /></svg>
            </span>
            <input
              className="search-input"
              type="text"
              placeholder="Cari template HR, laporan keuangan, atau kelas..."
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
            />
          </div>
          <div className="filter-pills">
            {FILTERS.map(f => (
              <button
                key={f}
                type="button"
                className={`filter-pill${activeFilter === f ? ' active' : ''}`}
                onClick={() => setActiveFilter(f)}
              >
                {f}
              </button>
            ))}
          </div>
        </div>

        {/* ERROR BANNER — hanya tampil kalau ada masalah koneksi */}
        {dbError && dbError !== 'empty' && (
          <div className="error-banner">
            <span className="error-banner-icon">⚠️</span>
            <div>
              <div className="error-banner-title">Database belum terhubung</div>
              <div className="error-banner-body">
                Katalog menampilkan data contoh. Untuk menampilkan produk nyata, pastikan variabel <code>VITE_SUPABASE_URL</code> dan <code>VITE_SUPABASE_ANON_KEY</code> sudah diisi dengan benar di file <code>.env</code>, lalu restart Vite.
              </div>
            </div>
          </div>
        )}

        {/* LOADING */}
        {loading ? (
          <div className="loading-state">
            <div className="loading-spinner" />
            <p className="loading-text">Memuat katalog produk...</p>
          </div>
        ) : filtered.length === 0 ? (
          <div className="empty-state">
            <div className="empty-icon">🔍</div>
            <div className="empty-title">Produk tidak ditemukan</div>
            <p className="empty-body">Coba kata kunci lain atau tampilkan semua kategori.</p>
            <button
              type="button"
              className="product-btn"
              onClick={() => {
                setSearchQuery('');
                setActiveFilter('Semua');
              }}
            >
              Reset Pencarian
            </button>
          </div>
        ) : (
          <div className="products-grid">
            {filtered.map(p => (
              <div className="product-card" key={p.id}>
                <div className="product-thumb">
                  <div className="product-thumb-ico">{getIcon(p.emoji)}</div>
                  <span className="product-thumb-badge">{p.category}</span>
                </div>
                <div className="product-info">
                  <span className="product-cat">{p.category}</span>
                  <div className="product-name">{p.name}</div>
                  <p className="product-desc">{p.description}</p>
                  <div className="product-meta-note">✓ Akses dikirim langsung ke email</div>
                  <div className="product-footer">
                    <div className="product-price-wrap">
                      <small>Investasi</small>
                      <span className="product-price">{p.price}</span>
                    </div>
                    <button type="button" className="product-btn" onClick={() => openModal(p)}>
                      Pesan Sekarang →
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* CUSTOM REQUEST BAND */}
        <div className="catalog-custom-band">
          <div>
            <h3>Butuh Sistem atau Template Custom untuk Perusahaan?</h3>
            <p>
              Jika bisnis Anda membutuhkan penyesuaian khusus—seperti website, aplikasi operasional, atau sistem HR &amp; payroll sesuai alur kerja perusahaan—kami siap membantu.
            </p>
          </div>
          <a
            href={buildWaLink('Halo ARRIVAR Indonesia, saya melihat katalog produk dan ingin menanyakan kebutuhan custom untuk bisnis saya.')}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary"
          >
            Tanya via WhatsApp →
          </a>
        </div>
      </div>

      {/* FOOTER */}
      <Footer />
      <ScrollTop />

      {/* ── MODAL CHECKOUT ── */}
      {isModalOpen && (
        <div
          className="modal-overlay"
          onClick={e => {
            if (e.target.classList.contains('modal-overlay')) setIsModalOpen(false);
          }}
        >
          <div className="modal-box">
            <button type="button" className="modal-close" onClick={() => setIsModalOpen(false)} aria-label="Tutup modal">
              ✕
            </button>

            <div className="modal-steps">
              <span className={`modal-step-dot ${paymentStep === 0 ? 'active' : 'done'}`}>1. Data Diri</span>
              <span className={`modal-step-dot ${paymentStep === 1 ? 'active' : paymentStep > 1 ? 'done' : ''}`}>2. QRIS</span>
              <span className={`modal-step-dot ${paymentStep === 2 ? 'active' : ''}`}>3. Verifikasi</span>
            </div>

            {feedback.text && (
              <div className={`modal-feedback ${feedback.type}`}>{feedback.text}</div>
            )}

            {paymentStep === 0 && (
              <>
                <div className="modal-eyebrow">Detail Pemesanan</div>
                <div className="modal-title">{modalData.name}</div>
                <div style={{ textAlign: 'center' }}>
                  <span className="modal-price-badge">Total: {modalData.price}</span>
                </div>
                <div className="modal-divider" />
                <p style={{ fontSize: '.8rem', color: 'var(--slate)', marginBottom: '1.25rem', textAlign: 'center' }}>
                  Lengkapi data diri untuk pengiriman invoice dan link akses produk.
                </p>

                <label className="form-label">Nama Lengkap</label>
                <input
                  className="form-input"
                  type="text"
                  placeholder="Sesuai KTP/Rekening"
                  value={formName}
                  onChange={e => setFormName(e.target.value)}
                />

                <label className="form-label">Nomor WhatsApp</label>
                <input
                  className="form-input"
                  type="tel"
                  placeholder="Contoh: 08123456789"
                  value={formPhone}
                  onChange={e => setFormPhone(e.target.value)}
                />

                <label className="form-label">Alamat Email</label>
                <input
                  className="form-input"
                  type="email"
                  placeholder="Untuk pengiriman akses produk"
                  value={formEmail}
                  onChange={e => setFormEmail(e.target.value)}
                />

                <button
                  type="button"
                  className="modal-btn-primary"
                  onClick={submitForm}
                  disabled={isSubmitting}
                >
                  {isSubmitting ? 'Memproses Pesanan...' : 'Lanjutkan ke Pembayaran →'}
                </button>
              </>
            )}

            {paymentStep === 1 && (
              <>
                <div className="total-display">
                  <div className="total-label">Total Pembayaran</div>
                  <div className="total-amount">{modalData.price}</div>
                </div>
                <div className="qris-box">
                  <div className="qris-label">Scan QRIS (Semua E-Wallet &amp; M-Banking)</div>
                  <img src="/qris.png" alt="QRIS Pembayaran" className="qris-img" />
                  <div className="qris-name">a.n. PT ARRIVAR INDONESIA</div>
                </div>
                <button
                  type="button"
                  className="modal-btn-primary"
                  onClick={handleConfirmPayment}
                  disabled={isConfirming}
                  style={{ background: '#22C55E', color: '#FFFFFF', marginBottom: '.6rem' }}
                >
                  {isConfirming ? 'Mengirim Konfirmasi...' : '✓ Saya Sudah Transfer'}
                </button>
                <button type="button" className="modal-btn-ghost" onClick={() => setPaymentStep(0)}>
                  ← Kembali ubah data
                </button>
                <a
                  href={buildWaLink(`Halo ARRIVAR Indonesia, saya butuh bantuan pembayaran untuk produk "${modalData.name}" (Order ID: ${orderId || '-'}).`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="modal-wa-help"
                >
                  Butuh bantuan? <strong>Hubungi via WhatsApp</strong>
                </a>
              </>
            )}

            {paymentStep === 2 && (
              <div className="waiting-box">
                <div className="waiting-icon">⏳</div>
                <div className="waiting-title">Menunggu Verifikasi Admin</div>
                <p className="waiting-body">
                  Terima kasih! Tim kami sedang mengecek dana masuk. Klik tombol di bawah secara berkala untuk mengecek status pesanan dan menerima akses ke email Anda.
                </p>
                <button
                  type="button"
                  className="modal-btn-dark"
                  onClick={checkApprovalStatus}
                  disabled={isChecking}
                >
                  {isChecking ? 'Mengecek Status...' : 'Cek Status Pembayaran'}
                </button>
                <button type="button" className="modal-btn-ghost" onClick={() => setIsModalOpen(false)}>
                  Tutup — Cek Nanti
                </button>
                <a
                  href={buildWaLink(`Halo ARRIVAR Indonesia, saya sudah transfer untuk "${modalData.name}" atas nama ${formName} (Order ID: ${orderId || '-'}). Mohon dibantu konfirmasinya.`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="modal-wa-help"
                >
                  Ingin konfirmasi lebih cepat? <strong>Chat Admin di WhatsApp</strong>
                </a>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
}