import React, { useEffect, useState } from 'react';

const css = `
.reel-wrap {
    position: relative;
    width: 100%;
    max-width: 100%;
    margin: 0 auto;
    user-select: none;
  }

  /* Ambient studio glow */
  .reel-glow {
    position: absolute;
    inset: -28px;
    background:
      radial-gradient(circle at 75% 25%, rgba(212, 175, 55, 0.2), transparent 55%),
      radial-gradient(circle at 20% 80%, rgba(13, 45, 74, 0.55), transparent 60%);
    filter: blur(32px);
    pointer-events: none;
    z-index: 0;
  }

  /* Frame utama bergaya layar studio / macOS app */
  .reel-window {
    position: relative;
    z-index: 1;
    background: linear-gradient(165deg, #0B1B34 0%, #050E1E 100%);
    border: 1px solid rgba(212, 175, 55, 0.32);
    border-radius: 18px;
    overflow: hidden;
    box-shadow:
      0 35px 80px rgba(0, 6, 18, 0.78),
      0 0 0 1px rgba(255, 255, 255, 0.05) inset;
  }

  /* Sapuan cahaya halus seperti refleksi kaca video */
  .reel-sheen {
    position: absolute;
    inset: 0;
    background: linear-gradient(
      115deg,
      transparent 20%,
      rgba(255, 255, 255, 0.04) 45%,
      rgba(212, 175, 55, 0.06) 50%,
      transparent 75%
    );
    transform: translateX(-100%);
    animation: reelSheen 7s ease-in-out infinite;
    pointer-events: none;
    z-index: 20;
  }
  @keyframes reelSheen {
    0%, 25% { transform: translateX(-100%); }
    55%, 100% { transform: translateX(120%); }
  }

  /* Topbar jendela aplikasi */
  .reel-topbar {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 0.75rem 1.1rem;
    background: rgba(255, 255, 255, 0.025);
    border-bottom: 1px solid rgba(255, 255, 255, 0.07);
  }
  .reel-dots {
    display: flex;
    gap: 6px;
  }
  .reel-dots span {
    width: 9px;
    height: 9px;
    border-radius: 50%;
    background: rgba(255, 255, 255, 0.16);
  }
  .reel-dots span:nth-child(1) { background: #D4AF37; }
  .reel-url {
    font-size: 0.68rem;
    font-weight: 500;
    color: var(--slate-light);
    background: rgba(0, 0, 0, 0.35);
    border: 1px solid rgba(255, 255, 255, 0.06);
    padding: 0.22rem 0.9rem;
    border-radius: 6px;
    letter-spacing: 0.03em;
  }
  .reel-live {
    display: inline-flex;
    align-items: center;
    gap: 5px;
    font-size: 0.62rem;
    font-weight: 700;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    color: #34D399;
  }
  .reel-live i {
    width: 6px;
    height: 6px;
    border-radius: 50%;
    background: #34D399;
    box-shadow: 0 0 8px #34D399;
    animation: reelBlink 1.5s infinite;
  }
  @keyframes reelBlink {
    0%, 100% { opacity: 1; }
    50% { opacity: 0.3; }
  }

  /* Body aplikasi: Sidebar + Canvas Utama */
  .reel-body {
    display: grid;
    grid-template-columns: 168px 1fr;
    min-height: 345px;
    position: relative;
  }

  /* Sidebar */
  .reel-sidebar {
    background: rgba(2, 9, 20, 0.55);
    border-right: 1px solid rgba(255, 255, 255, 0.06);
    padding: 1rem 0.75rem;
    display: flex;
    flex-direction: column;
    gap: 0.4rem;
    text-align: left;
  }
  .reel-side-label {
    font-size: 0.58rem;
    font-weight: 700;
    letter-spacing: 0.12em;
    text-transform: uppercase;
    color: rgba(167, 184, 198, 0.5);
    padding: 0 0.5rem 0.35rem;
  }
  .reel-menu-item {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    padding: 0.58rem 0.62rem;
    border-radius: 8px;
    font-size: 0.7rem;
    font-weight: 600;
    color: var(--slate-light);
    background: transparent;
    border: 1px solid transparent;
    cursor: pointer;
    text-align: left;
    white-space: nowrap;
    transition: all 0.3s cubic-bezier(0.16, 1, 0.3, 1);
  }
  .reel-menu-item .m-dot {
    width: 6px;
    height: 6px;
    border-radius: 50%;
    background: rgba(255, 255, 255, 0.2);
    flex-shrink: 0;
    transition: all 0.3s ease;
  }
  .reel-menu-item.active {
    background: rgba(212, 175, 55, 0.14);
    border-color: rgba(212, 175, 55, 0.35);
    color: var(--white);
  }
  .reel-menu-item.active .m-dot {
    background: var(--gold);
    box-shadow: 0 0 8px var(--gold);
  }

  .reel-side-card {
    margin-top: auto;
    background: rgba(212, 175, 55, 0.07);
    border: 1px solid rgba(212, 175, 55, 0.2);
    border-radius: 10px;
    padding: 0.7rem;
  }
  .reel-side-card small {
    display: block;
    font-size: 0.58rem;
    color: var(--gold);
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 0.06em;
    margin-bottom: 0.2rem;
  }
  .reel-side-card p {
    font-size: 0.64rem;
    color: var(--slate-light);
    line-height: 1.45;
  }

  /* Viewport Konten Utama */
  .reel-stage {
    padding: 1.15rem 1.25rem;
    position: relative;
    overflow: hidden;
    display: flex;
    flex-direction: column;
    gap: 0.95rem;
    text-align: left;
  }
  .reel-scene {
    animation: reelSceneIn 0.5s cubic-bezier(0.16, 1, 0.3, 1);
    display: flex;
    flex-direction: column;
    gap: 0.9rem;
    height: 100%;
    text-align: left;
  }
  @keyframes reelSceneIn {
    from { opacity: 0; transform: translateY(12px) scale(0.985); }
    to { opacity: 1; transform: translateY(0) scale(1); }
  }

  .reel-scene-head {
    display: flex;
    justify-content: space-between;
    align-items: flex-start;
    gap: 0.75rem;
    text-align: left;
  }
  .reel-scene-title {
    font-size: 0.96rem;
    font-weight: 700;
    color: var(--white);
    line-height: 1.25;
    text-align: left;
  }
  .reel-scene-sub {
    font-size: 0.7rem;
    color: var(--slate-light);
    margin-top: 2px;
    text-align: left;
  }
  .reel-status-pill {
    font-size: 0.62rem;
    font-weight: 700;
    color: #091529;
    background: var(--gold);
    padding: 0.22rem 0.6rem;
    border-radius: 100px;
    white-space: nowrap;
    flex-shrink: 0;
  }

  /* KPI Row */
  .reel-kpis {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 0.6rem;
  }
  .reel-kpi {
    background: rgba(255, 255, 255, 0.03);
    border: 1px solid rgba(255, 255, 255, 0.07);
    border-radius: 10px;
    padding: 0.65rem 0.75rem;
    text-align: left;
  }
  .reel-kpi small {
    display: block;
    font-size: 0.6rem;
    color: var(--slate-light);
    margin-bottom: 0.2rem;
  }
  .reel-kpi strong {
    display: block;
    font-size: 0.96rem;
    font-weight: 800;
    color: var(--white);
  }
  .reel-kpi span {
    font-size: 0.6rem;
    font-weight: 700;
    color: #34D399;
  }

  /* Scene 1 & 3: Live Animated SVG Chart */
  .reel-chart-card {
    background: rgba(2, 10, 24, 0.6);
    border: 1px solid rgba(255, 255, 255, 0.06);
    border-radius: 12px;
    padding: 0.8rem 0.9rem;
    flex: 1;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
  }
  .reel-chart-svg {
    width: 100%;
    height: 118px;
    overflow: visible;
    display: block;
  }
  .reel-draw-path {
    fill: none;
    stroke: #F0C230;
    stroke-width: 2.6;
    stroke-linecap: round;
    stroke-dasharray: 420;
    stroke-dashoffset: 420;
    animation: reelDraw 1.6s cubic-bezier(0.22, 1, 0.36, 1) forwards;
    filter: drop-shadow(0 0 8px rgba(240, 194, 48, 0.55));
  }
  @keyframes reelDraw {
    to { stroke-dashoffset: 0; }
  }
  .reel-area-fade {
    opacity: 0;
    animation: reelFadeIn 1s ease 0.4s forwards;
  }
  @keyframes reelFadeIn {
    to { opacity: 1; }
  }

  /* Scene 2: Sistem Operasional Perusahaan (Highlight HR) */
  .reel-ops-list {
    display: flex;
    flex-direction: column;
    gap: 0.55rem;
    flex: 1;
  }
  .reel-ops-row {
    background: rgba(255, 255, 255, 0.03);
    border: 1px solid rgba(255, 255, 255, 0.07);
    border-radius: 10px;
    padding: 0.65rem 0.8rem;
    text-align: left;
  }
  .reel-ops-row.featured {
    background: linear-gradient(135deg, rgba(212, 175, 55, 0.14) 0%, rgba(16, 36, 66, 0.45) 100%);
    border-color: rgba(212, 175, 55, 0.5);
    box-shadow: 0 8px 22px rgba(212, 175, 55, 0.1);
  }
  .reel-ops-top {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 0.5rem;
    font-size: 0.72rem;
    margin-bottom: 0.42rem;
  }
  .reel-ops-name {
    display: flex;
    align-items: center;
    gap: 0.45rem;
  }
  .reel-ops-top b { color: var(--white); font-weight: 600; }
  .reel-ops-badge {
    font-size: 0.56rem;
    font-weight: 800;
    letter-spacing: 0.05em;
    text-transform: uppercase;
    color: #091529;
    background: var(--gold);
    padding: 2px 6px;
    border-radius: 4px;
  }
  .reel-ops-status {
    font-size: 0.62rem;
    font-weight: 700;
    color: #34D399;
    background: rgba(52, 211, 153, 0.12);
    padding: 2px 7px;
    border-radius: 100px;
    white-space: nowrap;
  }
  .reel-bar-bg {
    height: 6px;
    background: rgba(255, 255, 255, 0.08);
    border-radius: 10px;
    overflow: hidden;
  }
  .reel-bar-fill {
    height: 100%;
    border-radius: 10px;
    background: linear-gradient(90deg, var(--gold), var(--gold-light));
    width: 0%;
    animation: reelFillBar 1.4s cubic-bezier(0.16, 1, 0.3, 1) forwards;
  }
  @keyframes reelFillBar {
    to { width: var(--target-w, 100%); }
  }

  /* Live Toast Notification di kanan bawah layar */
  .reel-toast {
    position: absolute;
    right: 1rem;
    bottom: 1rem;
    background: rgba(9, 23, 44, 0.96);
    border: 1px solid rgba(212, 175, 55, 0.45);
    border-radius: 10px;
    padding: 0.55rem 0.8rem;
    display: flex;
    align-items: center;
    gap: 0.55rem;
    box-shadow: 0 14px 32px rgba(0, 0, 0, 0.55);
    animation: reelToastPop 0.55s cubic-bezier(0.16, 1, 0.3, 1) 0.7s both;
    z-index: 12;
    text-align: left;
  }
  @keyframes reelToastPop {
    from { opacity: 0; transform: translateY(14px) scale(0.94); }
    to { opacity: 1; transform: translateY(0) scale(1); }
  }
  .reel-toast-ico {
    width: 22px;
    height: 22px;
    border-radius: 50%;
    background: rgba(52, 211, 153, 0.16);
    color: #34D399;
    display: grid;
    place-items: center;
    font-size: 0.7rem;
    font-weight: 800;
    flex-shrink: 0;
  }
  .reel-toast-txt strong {
    display: block;
    font-size: 0.68rem;
    color: var(--white);
    line-height: 1.2;
  }
  .reel-toast-txt span {
    font-size: 0.6rem;
    color: var(--slate-light);
  }

  /* Kursor Virtual Animasi (Memberi efek seperti Video Screen-Recording) */
  .reel-cursor {
    position: absolute;
    width: 18px;
    height: 18px;
    pointer-events: none;
    z-index: 25;
    transition: left 0.85s cubic-bezier(0.22, 1, 0.36, 1), top 0.85s cubic-bezier(0.22, 1, 0.36, 1);
    filter: drop-shadow(0 4px 8px rgba(0, 0, 0, 0.6));
  }
  .reel-cursor-ring {
    position: absolute;
    top: -6px;
    left: -6px;
    width: 24px;
    height: 24px;
    border-radius: 50%;
    border: 2px solid var(--gold);
    opacity: 0;
    animation: reelClickRipple 0.7s ease-out;
  }
  @keyframes reelClickRipple {
    0% { transform: scale(0.4); opacity: 0.9; }
    100% { transform: scale(1.6); opacity: 0; }
  }

  /* Timeline Scrubber di bagian paling bawah */
  .reel-timeline {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 4px;
    padding: 0.55rem 0.85rem;
    background: rgba(0, 0, 0, 0.42);
    border-top: 1px solid rgba(255, 255, 255, 0.06);
  }
  .reel-seg {
    height: 3px;
    border-radius: 4px;
    background: rgba(255, 255, 255, 0.12);
    overflow: hidden;
  }
  .reel-seg-fill {
    height: 100%;
    width: 0%;
    background: linear-gradient(90deg, var(--gold), var(--gold-light));
  }
  .reel-seg.done .reel-seg-fill { width: 100%; }
  .reel-seg.active .reel-seg-fill {
    animation: reelProgress 4.5s linear forwards;
  }
  @keyframes reelProgress {
    from { width: 0%; }
    to { width: 100%; }
  }

  @media (max-width: 640px) {
    .reel-body { grid-template-columns: 1fr; }
    .reel-sidebar {
      flex-direction: row;
      overflow-x: auto;
      border-right: none;
      border-bottom: 1px solid rgba(255, 255, 255, 0.06);
      padding: 0.6rem;
    }
    .reel-side-label, .reel-side-card, .reel-cursor { display: none; }
    .reel-kpis { grid-template-columns: 1fr; }
  }
`;

// Posisi kursor virtual untuk tiap adegan (persentase relatif terhadap .reel-body)
const CURSOR_POS = [
  { left: '15%', top: '20%' }, // Mengklik menu 1: Web & App
  { left: '15%', top: '33%' }, // Mengklik menu 2: Sistem Operasional
  { left: '15%', top: '46%' }, // Mengklik menu 3: Dukungan Bisnis
];

export default function HeroMotionShowcase() {
  const [scene, setScene] = useState(0);

  // Auto-loop mulus setiap 4.5 detik seperti video demo produk
  useEffect(() => {
    const timer = setInterval(() => {
      setScene((prev) => (prev + 1) % 3);
    }, 4500);
    return () => clearInterval(timer);
  }, []);

  const cursor = CURSOR_POS[scene];

  return (
    <>
      <style>{css}</style>
      <div className="reel-wrap" aria-label="Video Simulasi Sistem Digital ARRIVAR">
        <div className="reel-glow" />

        <div className="reel-window">
          <div className="reel-sheen" />

          {/* Topbar */}
          <div className="reel-topbar">
            <div className="reel-dots">
              <span /><span /><span />
            </div>
            <div className="reel-url">app.arrivar.id / workspace</div>
            <div className="reel-live">
              <i /> Live Demo
            </div>
          </div>

          {/* Body */}
          <div className="reel-body">
            {/* Sidebar */}
            <aside className="reel-sidebar">
              <span className="reel-side-label">Ekosistem</span>
              <button
                type="button"
                className={`reel-menu-item ${scene === 0 ? 'active' : ''}`}
                onClick={() => setScene(0)}
              >
                <span className="m-dot" /> Web &amp; App
              </button>
              <button
                type="button"
                className={`reel-menu-item ${scene === 1 ? 'active' : ''}`}
                onClick={() => setScene(1)}
              >
                <span className="m-dot" /> Sistem Operasional
              </button>
              <button
                type="button"
                className={`reel-menu-item ${scene === 2 ? 'active' : ''}`}
                onClick={() => setScene(2)}
              >
                <span className="m-dot" /> Dukungan Bisnis
              </button>

              <div className="reel-side-card">
                <small>ARRIVAR.id</small>
                <p>Satu ekosistem untuk operasional rapi &amp; bisnis melaju.</p>
              </div>
            </aside>

            {/* Stage Konten */}
            <div className="reel-stage">
              {scene === 0 && (
                <div className="reel-scene" key="scene-0">
                  <div className="reel-scene-head">
                    <div>
                      <div className="reel-scene-title">Website &amp; Aplikasi Bisnis</div>
                      <div className="reel-scene-sub">Performa konversi &amp; kecepatan sistem</div>
                    </div>
                    <span className="reel-status-pill">Online • 0.8 dtk</span>
                  </div>

                  <div className="reel-kpis">
                    <div className="reel-kpi">
                      <small>Pengunjung</small>
                      <strong>12.4K</strong>
                      <span>▲ +68%</span>
                    </div>
                    <div className="reel-kpi">
                      <small>Konversi</small>
                      <strong>+142%</strong>
                      <span>▲ Stabil</span>
                    </div>
                    <div className="reel-kpi">
                      <small>Uptime</small>
                      <strong>99.9%</strong>
                      <span>✓ Terpantau</span>
                    </div>
                  </div>

                  <div className="reel-chart-card">
                    <svg className="reel-chart-svg" viewBox="0 0 360 110">
                      <defs>
                        <linearGradient id="reelGrad1" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="0%" stopColor="#F0C230" stopOpacity="0.35" />
                          <stop offset="100%" stopColor="#F0C230" stopOpacity="0" />
                        </linearGradient>
                      </defs>
                      <path
                        className="reel-area-fade"
                        d="M 6 95 C 55 88, 75 68, 125 62 C 175 56, 210 32, 265 26 C 305 22, 330 12, 354 8 L 354 106 L 6 106 Z"
                        fill="url(#reelGrad1)"
                      />
                      <path
                        className="reel-draw-path"
                        d="M 6 95 C 55 88, 75 68, 125 62 C 175 56, 210 32, 265 26 C 305 22, 330 12, 354 8"
                      />
                    </svg>
                  </div>

                  <div className="reel-toast">
                    <div className="reel-toast-ico">✓</div>
                    <div className="reel-toast-txt">
                      <strong>Website Siap Operasional</strong>
                      <span>Terhubung langsung ke WhatsApp &amp; Katalog</span>
                    </div>
                  </div>
                </div>
              )}

              {scene === 1 && (
                <div className="reel-scene" key="scene-1">
                  <div className="reel-scene-head">
                    <div>
                      <div className="reel-scene-title">Sistem Operasional Perusahaan</div>
                      <div className="reel-scene-sub">Otomasi HR, keuangan &amp; alur kerja harian</div>
                    </div>
                    <span className="reel-status-pill">Siap Pakai</span>
                  </div>

                  <div className="reel-ops-list">
                    <div className="reel-ops-row featured">
                      <div className="reel-ops-top">
                        <div className="reel-ops-name">
                          <b>Sistem HR, Absensi &amp; Payroll</b>
                          <span className="reel-ops-badge">Unggulan</span>
                        </div>
                        <span className="reel-ops-status">100% Otomatis</span>
                      </div>
                      <div className="reel-bar-bg">
                        <div className="reel-bar-fill" style={{ '--target-w': '100%' }} />
                      </div>
                    </div>

                    <div className="reel-ops-row">
                      <div className="reel-ops-top">
                        <b>Laporan Keuangan &amp; Arus Kas</b>
                        <span className="reel-ops-status">Real-time</span>
                      </div>
                      <div className="reel-bar-bg">
                        <div className="reel-bar-fill" style={{ '--target-w': '92%' }} />
                      </div>
                    </div>

                    <div className="reel-ops-row">
                      <div className="reel-ops-top">
                        <b>Kontrol Inventaris &amp; Operasional</b>
                        <span className="reel-ops-status">Terpantau ✓</span>
                      </div>
                      <div className="reel-bar-bg">
                        <div className="reel-bar-fill" style={{ '--target-w': '88%' }} />
                      </div>
                    </div>
                  </div>

                  <div className="reel-toast">
                    <div className="reel-toast-ico">✓</div>
                    <div className="reel-toast-txt">
                      <strong>Operasional Jauh Lebih Rapi</strong>
                      <span>Pangkas kerja manual &amp; tingkatkan akurasi tim</span>
                    </div>
                  </div>
                </div>
              )}

              {scene === 2 && (
                <div className="reel-scene" key="scene-2">
                  <div className="reel-scene-head">
                    <div>
                      <div className="reel-scene-title">Dukungan Pertumbuhan Bisnis</div>
                      <div className="reel-scene-sub">Optimalkan profit &amp; skalabilitas usaha Anda</div>
                    </div>
                    <span className="reel-status-pill">Scale-Up</span>
                  </div>

                  <div className="reel-kpis">
                    <div className="reel-kpi">
                      <small>Target Profit</small>
                      <strong>Optimal</strong>
                      <span>▲ Bertumbuh</span>
                    </div>
                    <div className="reel-kpi">
                      <small>Efisiensi Biaya</small>
                      <strong>+32%</strong>
                      <span>▲ Lebih Hemat</span>
                    </div>
                    <div className="reel-kpi">
                      <small>Integrasi</small>
                      <strong>Siap</strong>
                      <span>✓ InvestGuard</span>
                    </div>
                  </div>

                  <div className="reel-chart-card">
                    <svg className="reel-chart-svg" viewBox="0 0 360 110">
                      <defs>
                        <linearGradient id="reelGrad2" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="0%" stopColor="#34D399" stopOpacity="0.3" />
                          <stop offset="100%" stopColor="#34D399" stopOpacity="0" />
                        </linearGradient>
                      </defs>
                      <path
                        className="reel-area-fade"
                        d="M 6 92 C 60 86, 100 72, 155 58 C 205 45, 255 38, 305 20 C 325 14, 342 10, 354 8 L 354 106 L 6 106 Z"
                        fill="url(#reelGrad2)"
                      />
                      <path
                        className="reel-draw-path"
                        style={{ stroke: '#34D399', filter: 'drop-shadow(0 0 8px rgba(52,211,153,0.5))' }}
                        d="M 6 92 C 60 86, 100 72, 155 58 C 205 45, 255 38, 305 20 C 325 14, 342 10, 354 8"
                      />
                    </svg>
                  </div>

                  <div className="reel-toast">
                    <div className="reel-toast-ico">✓</div>
                    <div className="reel-toast-txt">
                      <strong>Siap Ekspansi &amp; Profit Lebih Besar</strong>
                      <span>Terhubung dengan ekosistem dukungan bisnis ARRIVAR</span>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Kursor Virtual yang Bergerak & Mengklik Otomatis */}
            <div className="reel-cursor" style={{ left: cursor.left, top: cursor.top }}>
              <div className="reel-cursor-ring" key={`ring-${scene}`} />
              <svg width="18" height="18" viewBox="0 0 24 24" fill="#FFFFFF" stroke="#091529" strokeWidth="2">
                <path d="M5 3l14 9-6.5 1.5L9 20 5 3z" />
              </svg>
            </div>
          </div>

          {/* Timeline Scrubber */}
          <div className="reel-timeline" aria-hidden="true">
            {[0, 1, 2].map((idx) => (
              <div
                key={idx}
                className={`reel-seg ${scene > idx ? 'done' : ''} ${scene === idx ? 'active' : ''}`}
              >
                <div className="reel-seg-fill" key={scene === idx ? `active-${scene}` : `idle-${idx}`} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}