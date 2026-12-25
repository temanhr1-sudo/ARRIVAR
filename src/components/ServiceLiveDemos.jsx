import React, { useState } from 'react';

const demoCss = `
  .sld-box {
    background: linear-gradient(165deg, #0B1D38 0%, #050F20 100%);
    border: 1px solid rgba(212, 175, 55, 0.32);
    border-radius: 16px;
    overflow: hidden;
    box-shadow: 0 28px 64px rgba(0, 10, 28, 0.28);
    color: var(--white);
    font-family: var(--ff);
  }
  .sld-bar {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 0.7rem 1rem;
    background: rgba(255, 255, 255, 0.03);
    border-bottom: 1px solid rgba(255, 255, 255, 0.08);
  }
  .sld-dots { display: flex; gap: 6px; }
  .sld-dots span { width: 8px; height: 8px; border-radius: 50%; background: rgba(255,255,255,0.18); }
  .sld-dots span:first-child { background: var(--gold); }
  .sld-url {
    font-size: 0.68rem;
    color: var(--slate-light);
    background: rgba(0,0,0,0.35);
    padding: 0.2rem 0.75rem;
    border-radius: 6px;
    border: 1px solid rgba(255,255,255,0.06);
  }
  .sld-live {
    font-size: 0.62rem;
    font-weight: 700;
    color: #34D399;
    text-transform: uppercase;
    letter-spacing: 0.08em;
  }
  .sld-body { padding: 1.25rem; }

  .sld-tabs {
    display: inline-flex;
    background: rgba(0,0,0,0.35);
    border: 1px solid rgba(255,255,255,0.08);
    border-radius: 8px;
    padding: 3px;
    gap: 4px;
    margin-bottom: 1.15rem;
  }
  .sld-tab {
    background: transparent;
    border: none;
    color: var(--slate-light);
    font-family: var(--ff);
    font-size: 0.7rem;
    font-weight: 600;
    padding: 0.4rem 0.8rem;
    border-radius: 6px;
    cursor: pointer;
    transition: all 0.2s ease;
  }
  .sld-tab.active {
    background: var(--gold);
    color: #091529;
    font-weight: 700;
  }

  .sld-grid-2 {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 0.75rem;
    margin-bottom: 1rem;
  }
  .sld-stat {
    background: rgba(255,255,255,0.035);
    border: 1px solid rgba(255,255,255,0.07);
    border-radius: 10px;
    padding: 0.8rem 0.9rem;
  }
  .sld-stat small {
    display: block;
    font-size: 0.64rem;
    color: var(--slate-light);
    margin-bottom: 0.2rem;
  }
  .sld-stat strong {
    display: block;
    font-size: 1.05rem;
    font-weight: 800;
    color: var(--white);
  }
  .sld-stat span {
    font-size: 0.65rem;
    color: #34D399;
    font-weight: 600;
  }

  .sld-list {
    display: flex;
    flex-direction: column;
    gap: 0.55rem;
  }
  .sld-row {
    display: flex;
    align-items: center;
    justify-content: space-between;
    background: rgba(255,255,255,0.03);
    border: 1px solid rgba(255,255,255,0.06);
    border-radius: 8px;
    padding: 0.65rem 0.85rem;
    font-size: 0.76rem;
  }
  .sld-row b { color: var(--white); font-weight: 600; }
  .sld-row small { display: block; font-size: 0.64rem; color: var(--slate-light); }
  .sld-pill-ok {
    font-size: 0.64rem;
    font-weight: 700;
    color: #34D399;
    background: rgba(52,211,153,0.12);
    padding: 0.22rem 0.6rem;
    border-radius: 100px;
    white-space: nowrap;
  }
  .sld-pill-gold {
    font-size: 0.64rem;
    font-weight: 700;
    color: #091529;
    background: var(--gold);
    padding: 0.22rem 0.6rem;
    border-radius: 100px;
    white-space: nowrap;
  }

  .sld-action-btn {
    margin-top: 1rem;
    width: 100%;
    padding: 0.7rem 1rem;
    border-radius: 8px;
    border: 1px solid rgba(212,175,55,0.45);
    background: rgba(212,175,55,0.14);
    color: var(--gold-light);
    font-family: var(--ff);
    font-size: 0.74rem;
    font-weight: 700;
    cursor: pointer;
    transition: all 0.25s ease;
  }
  .sld-action-btn:hover {
    background: var(--gold);
    color: #091529;
  }

  .sld-range-wrap {
    background: rgba(255,255,255,0.03);
    border: 1px solid rgba(255,255,255,0.07);
    border-radius: 10px;
    padding: 0.9rem 1rem;
    margin-bottom: 1rem;
  }
  .sld-range-head {
    display: flex;
    justify-content: space-between;
    font-size: 0.74rem;
    margin-bottom: 0.55rem;
    color: var(--slate-light);
  }
  .sld-range-head b { color: var(--gold-light); }
  .sld-range {
    width: 100%;
    accent-color: #D4AF37;
    cursor: pointer;
  }
`;

/* ── DEMO 1: WEBSITE & APLIKASI BISNIS ── */
export function WebAppLiveDemo() {
  const [view, setView] = useState('landing');

  return (
    <>
      <style>{demoCss}</style>
      <div className="sld-box">
        <div className="sld-bar">
          <div className="sld-dots"><span /><span /><span /></div>
          <div className="sld-url">demo.arrivar.id / {view}</div>
          <span className="sld-live">● Interactive</span>
        </div>
        <div className="sld-body">
          <div className="sld-tabs">
            <button type="button" className={`sld-tab ${view === 'landing' ? 'active' : ''}`} onClick={() => setView('landing')}>
              Company Profile
            </button>
            <button type="button" className={`sld-tab ${view === 'admin' ? 'active' : ''}`} onClick={() => setView('admin')}>
              Dashboard Admin
            </button>
          </div>

          {view === 'landing' ? (
            <>
              <div className="sld-grid-2">
                <div className="sld-stat">
                  <small>Kecepatan Load</small>
                  <strong>0.8 Detik</strong>
                  <span>▲ Core Web Vitals 98/100</span>
                </div>
                <div className="sld-stat">
                  <small>Leads Masuk (30 Hari)</small>
                  <strong>148 Prospek</strong>
                  <span>▲ Terhubung WhatsApp</span>
                </div>
              </div>
              <div className="sld-list">
                <div className="sld-row">
                  <div><b>Desain Responsif Mobile &amp; Desktop</b><small>Tampil tajam di semua ukuran layar</small></div>
                  <span className="sld-pill-ok">Aktif</span>
                </div>
                <div className="sld-row">
                  <div><b>SEO Dasar &amp; Struktur Konversi</b><small>Mudah ditemukan di Google &amp; jelas dibaca</small></div>
                  <span className="sld-pill-gold">Siap Jual</span>
                </div>
              </div>
            </>
          ) : (
            <>
              <div className="sld-grid-2">
                <div className="sld-stat">
                  <small>Pesanan / Inquiry Aktif</small>
                  <strong>24 Transaksi</strong>
                  <span>▲ Update Real-time</span>
                </div>
                <div className="sld-stat">
                  <small>Status Server</small>
                  <strong>99.9% Online</strong>
                  <span>✓ Auto-Backup Harian</span>
                </div>
              </div>
              <div className="sld-list">
                <div className="sld-row">
                  <div><b>Kelola Konten &amp; Layanan Sendiri</b><small>Tanpa perlu paham coding</small></div>
                  <span className="sld-pill-ok">Mudah</span>
                </div>
                <div className="sld-row">
                  <div><b>Export Laporan ke Excel / PDF</b><small>Sekali klik langsung siap rapat</small></div>
                  <span className="sld-pill-gold">1 Klik</span>
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </>
  );
}

/* ── DEMO 2: SISTEM OPERASIONAL & HR (UNGGULAN) ── */
export function HrOpsLiveDemo() {
  const [calculated, setCalculated] = useState(false);

  return (
    <>
      <style>{demoCss}</style>
      <div className="sld-box">
        <div className="sld-bar">
          <div className="sld-dots"><span /><span /><span /></div>
          <div className="sld-url">hr-ops.arrivar.id / payroll</div>
          <span className="sld-live">● Live Simulator</span>
        </div>
        <div className="sld-body">
          <div className="sld-grid-2">
            <div className="sld-stat">
              <small>Total Karyawan Aktif</small>
              <strong>48 Orang</strong>
              <span>✓ Absensi Tersinkron</span>
            </div>
            <div className="sld-stat">
              <small>Status Payroll &amp; PPh 21</small>
              <strong>{calculated ? '100% Selesai' : 'Siap Hitung'}</strong>
              <span>{calculated ? '▲ Slip gaji otomatis dibuat' : 'Klik tombol di bawah'}</span>
            </div>
          </div>

          <div className="sld-list">
            <div className="sld-row">
              <div><b>Rekap Kehadiran &amp; Lembur</b><small>Tarik data otomatis tanpa input manual</small></div>
              <span className="sld-pill-ok">{calculated ? 'Terverifikasi' : 'Siap'}</span>
            </div>
            <div className="sld-row">
              <div><b>Perhitungan BPJS, PPh 21 &amp; Slip Gaji</b><small>Akurat mengikuti regulasi terbaru</small></div>
              <span className={calculated ? 'sld-pill-ok' : 'sld-pill-gold'}>
                {calculated ? '48 Slip Siap' : 'Otomatis'}
              </span>
            </div>
          </div>

          <button
            type="button"
            className="sld-action-btn"
            onClick={() => setCalculated((prev) => !prev)}
          >
            {calculated ? '↻ Reset Simulasi Payroll' : '▶ Coba Hitung Payroll Otomatis (1 Klik)'}
          </button>
        </div>
      </div>
    </>
  );
}

/* ── DEMO 3: DUKUNGAN PERTUMBUHAN BISNIS ── */
export function GrowthLiveDemo() {
  const [efficiency, setEfficiency] = useState(25);
  const baseCost = 100; // Rp 100 Jt/bulan ilustrasi biaya operasional
  const savedPerMonth = Math.round((baseCost * efficiency) / 100);
  const savedPerYear = savedPerMonth * 12;

  return (
    <>
      <style>{demoCss}</style>
      <div className="sld-box">
        <div className="sld-bar">
          <div className="sld-dots"><span /><span /><span /></div>
          <div className="sld-url">growth.arrivar.id / simulator</div>
          <span className="sld-live">● Interactive</span>
        </div>
        <div className="sld-body">
          <div className="sld-range-wrap">
            <div className="sld-range-head">
              <span>Simulasi Efisiensi Operasional</span>
              <b>+{efficiency}% Lebih Efisien</b>
            </div>
            <input
              type="range"
              min="10"
              max="45"
              step="5"
              value={efficiency}
              onChange={(e) => setEfficiency(Number(e.target.value))}
              className="sld-range"
              aria-label="Geser persentase efisiensi operasional"
            />
          </div>

          <div className="sld-grid-2">
            <div className="sld-stat">
              <small>Potensi Hemat / Bulan</small>
              <strong>Rp {savedPerMonth} Juta</strong>
              <span>▲ Dari pos biaya manual</span>
            </div>
            <div className="sld-stat">
              <small>Tambahan Profit / Tahun</small>
              <strong>Rp {savedPerYear} Juta</strong>
              <span>▲ Siap dialokasikan ekspansi</span>
            </div>
          </div>

          <div className="sld-list">
            <div className="sld-row">
              <div><b>Integrasi Ekosistem InvestGuard</b><small>Kelola surplus kas &amp; pertumbuhan aset lebih terukur</small></div>
              <span className="sld-pill-gold">Siap Integrasi</span>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}