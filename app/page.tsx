'use client';

import Image from 'next/image';
import { useEffect, useRef, useState, useCallback } from 'react';

/* ================================================================
   DATA
   ================================================================ */
const NAV_SECTIONS = [
  { id: 'landing', label: 'Prelude', icon: '⌂' },
  { id: 'about', label: 'Dossier', icon: '✎' },
  { id: 'projects', label: 'Missions', icon: '⚔' },
  { id: 'skills', label: 'Stats', icon: '◈' },
  { id: 'contact', label: 'Dispatch', icon: '✉' },
];

const PROJECTS = [
  {
    id: 'udaan',
    images: [
      '/img/udaan.jpeg',
      '/img/more images/udaan/WhatsApp Image 2026-06-24 at 10.54.11 PM.jpeg',
      '/img/more images/udaan/WhatsApp Image 2026-06-24 at 10.54.11 PM (1).jpeg',
    ],
    genre: 'Mobile · Casual',
    title: 'Udaan',
    desc: 'A Flappy Bird-inspired mobile game with a vibrant Indian soul. Deceptively simple, relentlessly addictive — a love letter wrapped in colour and chaos.',
    tags: ['Unity', 'C#', 'Mobile', '2D', 'Casual'],
    status: 'completed' as const,
    statusText: 'Completed',
    pinColor: '#8b1a1a',
    sealColor: '#8b1a1a',
  },
  {
    id: 'hokaga',
    images: [
      '/img/hokago.jpeg',
      '/img/more images/hokago/bhb.jpeg',
      '/img/more images/hokago/fv.jpeg',
      '/img/more images/hokago/WhatsApp Image 2026-04-12 at 8.53.58 PM.jpeg',
    ],
    genre: 'PC · Anomaly Horror',
    title: 'Hokaga',
    desc: 'An Exit 8-inspired anomaly horror game. Every corridor looks the same. Something is different. Find it — or keep walking and hope it doesn\'t find you.',
    tags: ['Unity', 'C#', 'Horror', 'Atmospheric', '3D'],
    status: 'completed' as const,
    statusText: 'Completed',
    pinColor: '#3b0b0b',
    sealColor: '#3b0b0b',
  },
  {
    id: 'posted',
    images: [
      '/img/Posted Episode 1 - hollow dept.jpeg',
      '/img/more images/posted/Screenshot 2026-06-23 223428.png',
      '/img/more images/posted/Screenshot 2026-06-23 223855.png',
      '/img/more images/posted/Screenshot 2026-06-23 224027.png',
      '/img/more images/posted/Screenshot 2026-06-24 002610.png',
    ],
    genre: 'PC · Psychological Horror',
    title: 'POSTED',
    desc: 'A large-scale psychological horror game set in the real India. Grounded stories. Liminal spaces. Truths that shouldn\'t be found.',
    tags: ['Unity', 'C#', 'Psychological Horror', 'Open World', 'India'],
    status: 'dev' as const,
    statusText: 'In Development',
    pinColor: '#c9a227',
    sealColor: '#8a6c18',
    comingSoon: true,
  },
];

const SKILL_CATS = [
  {
    title: 'Game Craft',
    skills: ['Unity Engine', 'Game Design', 'Level Design', 'Gameplay Systems', 'Horror Design'],
  },
  {
    title: 'Dev & Code',
    skills: ['C#', 'Git', 'UI / UX Design', 'Sound Design', 'Mobile Development'],
  },
];

const QUESTS = [
  { icon: '🏆', count: '2×', name: 'Game Jam' },
  { icon: '🎖', count: '1×', name: 'Hackathon' },
];

/* ================================================================
   COMPONENTS
   ================================================================ */

/* ─── Custom Cursor ─── */
function CustomCursor() {
  const ref = useRef<HTMLDivElement>(null);
  const [clicked, setClicked] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    if (window.matchMedia('(max-width: 900px)').matches || ('ontouchstart' in window) || navigator.maxTouchPoints > 0) {
      setIsMobile(true);
      return;
    }

    const el = ref.current;
    if (!el) return;
    let x = 0, y = 0, tx = 0, ty = 0;
    const move = (e: MouseEvent) => { tx = e.clientX; ty = e.clientY; };
    const over = (e: MouseEvent) => {
      const t = e.target as Element;
      el.classList.toggle('hovering', !!t.closest('a,button,.project-card,.journal-tag,.skill-chip,.quest-card,.gallery-btn,.lightbox-nav,.lightbox-close'));
    };
    const down = () => setClicked(true);
    const up = () => setClicked(false);

    let raf: number;
    const tick = () => {
      x += (tx - x) * 0.25; y += (ty - y) * 0.25;
      el.style.left = x + 'px'; el.style.top = y + 'px';
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    window.addEventListener('mousemove', move);
    window.addEventListener('mouseover', over);
    window.addEventListener('mousedown', down);
    window.addEventListener('mouseup', up);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('mousemove', move);
      window.removeEventListener('mouseover', over);
      window.removeEventListener('mousedown', down);
      window.removeEventListener('mouseup', up);
    };
  }, []);

  if (isMobile) return null;

  return (
    <div id="custom-cursor" ref={ref} className={clicked ? 'firing' : ''}>
      <svg viewBox="0 0 32 32" fill="none">
        {/* Outer Brass Casing */}
        <circle cx="16" cy="16" r="14" fill="#a4803a" stroke="#4a3712" strokeWidth="1" />
        <circle cx="16" cy="16" r="12" stroke="#d4ab57" strokeWidth="0.5" />

        {/* Inner Ring (Primer Pocket) */}
        <circle cx="16" cy="16" r="5.5" fill="#8a6c18" stroke="#3d2d0c" strokeWidth="1" />

        {/* Primer (Copper/Silver) */}
        <circle cx="16" cy="16" r="4.5" fill="#c4aa8b" stroke="#615545" strokeWidth="0.5" />

        {/* Firing Pin Dent (Appears on Click) */}
        <circle className="firing-pin" cx="16" cy="16" r="1.5" fill="#141414" opacity={clicked ? 1 : 0} style={{ transition: 'opacity 0.05s' }} />

        {/* Engraved Dots for "MAGNUM" look */}
        <circle cx="16" cy="5" r="0.8" fill="#4a3712" />
        <circle cx="16" cy="27" r="0.8" fill="#4a3712" />
        <circle cx="5" cy="16" r="0.8" fill="#4a3712" />
        <circle cx="27" cy="16" r="0.8" fill="#4a3712" />
      </svg>
    </div>
  );
}

/* ─── Chapter Screen ─── */
function ChapterScreen({ chapter }: { chapter: { label: string; title: string } | null }) {
  const [active, setActive] = useState(false);
  useEffect(() => {
    if (!chapter) return;
    setActive(true);
    const t = setTimeout(() => setActive(false), 1000);
    return () => clearTimeout(t);
  }, [chapter]);
  return (
    <div id="chapter-screen" className={active ? 'active' : ''}>
      <span className="chapter-label">{chapter?.label}</span>
      <div className="chapter-line" />
      <h2 className="chapter-title">{chapter?.title}</h2>
      <div className="chapter-line" />
    </div>
  );
}

/* ─── Loading Screen — clean RDR2 style ─── */
function LoadingScreen({ onDone }: { onDone: () => void }) {
  const [hidden, setHidden] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => { setHidden(true); setTimeout(onDone, 600); }, 3000);
    return () => clearTimeout(t);
  }, [onDone]);
  return (
    <div id="loading-screen" className={hidden ? 'hidden' : ''}>
      <div className="loading-ornament">
        <div className="loading-orn-line" />
        <div className="loading-orn-diamonds">
          <span>◆</span>
          <span>◆</span>
          <span>◆</span>
        </div>
        <div className="loading-orn-line" />
      </div>
      <div className="loading-title-block">
        <div className="loading-logo">THE CHRONICLE</div>
      </div>
      <div className="loading-bar-wrap">
        <div className="loading-bar-container"><div className="loading-bar" /></div>
        <div className="loading-text">Loading World…</div>
      </div>
    </div>
  );
}

/* ─── RDR2 Weapon Wheel ─── */
function describeArc(x: number, y: number, innerRadius: number, outerRadius: number, startAngle: number, endAngle: number) {
  const polarToCartesian = (cx: number, cy: number, radius: number, angleInDegrees: number) => {
    const angleInRadians = (angleInDegrees - 90) * Math.PI / 180.0;
    return { x: cx + (radius * Math.cos(angleInRadians)), y: cy + (radius * Math.sin(angleInRadians)) };
  };
  const startOut = polarToCartesian(x, y, outerRadius, endAngle);
  const endOut = polarToCartesian(x, y, outerRadius, startAngle);
  const startIn = polarToCartesian(x, y, innerRadius, endAngle);
  const endIn = polarToCartesian(x, y, innerRadius, startAngle);
  const largeArcFlag = endAngle - startAngle <= 180 ? "0" : "1";
  return ["M", startOut.x, startOut.y, "A", outerRadius, outerRadius, 0, largeArcFlag, 0, endOut.x, endOut.y, "L", endIn.x, endIn.y, "A", innerRadius, innerRadius, 0, largeArcFlag, 1, startIn.x, startIn.y, "Z"].join(" ");
}

function WeaponWheel({ onNav }: { onNav: (id: string) => void }) {
  const [open, setOpen] = useState(false);
  const [hovered, setHovered] = useState<string | null>(null);

  const total = NAV_SECTIONS.length;
  const anglePerSlot = 360 / total;

  const slots = NAV_SECTIONS.map((s, i) => {
    const angleDeg = anglePerSlot * i;
    const rad = (angleDeg - 90) * Math.PI / 180;
    const r = 120; // Radius to place the icon
    return { ...s, x: Math.cos(rad) * r, y: Math.sin(rad) * r, startAngle: angleDeg - anglePerSlot / 2, endAngle: angleDeg + anglePerSlot / 2 };
  });

  useEffect(() => {
    const handler = (e: KeyboardEvent) => { if (e.key === 'Escape') setOpen(false); };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, []);

  const handleNav = (id: string) => {
    setOpen(false);
    setTimeout(() => onNav(id), 150);
  };

  return (
    <>
      <button id="wheel-trigger" onClick={() => setOpen(v => !v)} aria-label="Open navigation wheel">
        <svg viewBox="0 0 20 20" fill="none" stroke="#c41e1e" strokeWidth="1.4">
          <circle cx="10" cy="10" r="8" />
          <circle cx="10" cy="10" r="3" />
          <line x1="10" y1="2" x2="10" y2="5" />
          <line x1="10" y1="15" x2="10" y2="18" />
          <line x1="2" y1="10" x2="5" y2="10" />
          <line x1="15" y1="10" x2="18" y2="10" />
        </svg>
      </button>

      <div
        id="weapon-wheel-overlay"
        className={open ? 'open' : ''}
        onClick={e => { if (e.target === e.currentTarget) setOpen(false); }}
      >
        <div className="rdr-wheel" style={{ border: 'none', background: 'transparent', boxShadow: 'none' }}>

          <svg style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }} viewBox="0 0 420 420">
            <defs>
              <radialGradient id="hoverGrad" cx="50%" cy="50%" r="50%">
                <stop offset="60%" stopColor="rgba(196,30,30,0.6)" />
                <stop offset="100%" stopColor="rgba(139,26,26,0.1)" />
              </radialGradient>
              <filter id="glow">
                <feGaussianBlur stdDeviation="3" result="coloredBlur" />
                <feMerge><feMergeNode in="coloredBlur" /><feMergeNode in="SourceGraphic" /></feMerge>
              </filter>
            </defs>

            {/* Dark background ring */}
            <circle cx="210" cy="210" r="180" fill="rgba(6,4,10,0.75)" stroke="rgba(201,162,39,0.3)" strokeWidth="1" />
            <circle cx="210" cy="210" r="60" fill="none" stroke="rgba(201,162,39,0.5)" strokeWidth="1.5" />
            <circle cx="210" cy="210" r="185" fill="none" stroke="rgba(201,162,39,0.15)" strokeWidth="1" />

            {/* Segments */}
            {slots.map(s => {
              const isHovered = hovered === s.id;
              // Add a 2 degree gap
              const pathData = describeArc(210, 210, 60, 180, s.startAngle + 1.5, s.endAngle - 1.5);
              return (
                <path
                  key={s.id}
                  d={pathData}
                  fill={isHovered ? "url(#hoverGrad)" : "rgba(255,255,255,0.02)"}
                  stroke={isHovered ? "var(--war-red-glow)" : "rgba(201,162,39,0.2)"}
                  strokeWidth={isHovered ? "2" : "1"}
                  style={{ cursor: 'pointer', transition: 'all 0.2s ease', WebkitTapHighlightColor: 'transparent' }}
                  filter={isHovered ? "url(#glow)" : "none"}
                  onMouseEnter={() => setHovered(s.id)}
                  onMouseLeave={() => setHovered(null)}
                  onTouchStart={() => setHovered(s.id)}
                  onClick={() => handleNav(s.id)}
                />
              );
            })}
          </svg>

          {/* Weapon slots (Icons only, overlaid on top of segments) */}
          {slots.map(s => (
            <div
              key={s.id}
              className={`rdr-slot${hovered === s.id ? ' active' : ''}`}
              style={{
                transform: `translate(calc(-50% + ${s.x}px), calc(-50% + ${s.y}px))`,
                pointerEvents: 'none', // Let the SVG paths handle hover/click
                background: 'transparent',
                border: 'none',
                boxShadow: 'none'
              }}
            >
              <div className="slot-icon-box" style={{ background: 'transparent', border: 'none', fontSize: '1.4rem', color: hovered === s.id ? '#fff' : 'var(--parchment)' }}>
                {s.icon}
              </div>
            </div>
          ))}

          {/* Center close / active text */}
          <button className="wheel-center" onClick={() => setOpen(false)} style={{ background: 'var(--void)', border: '2px solid rgba(201,162,39,0.5)' }}>
            {hovered ? (
              <div style={{ fontFamily: 'var(--font-heading)', fontSize: '1.3rem', color: 'var(--parchment)', letterSpacing: '0.1em', textAlign: 'center', lineHeight: 1 }}>
                {NAV_SECTIONS.find(s => s.id === hovered)?.label}
              </div>
            ) : (
              <>
                <div className="wheel-center-x">✕</div>
                <div className="wheel-center-txt">Close</div>
              </>
            )}
          </button>

          <div className="wheel-esc-hint">ESC to close</div>
        </div>
      </div>
    </>
  );
}

/* ─── Right dot nav ─── */
function CompassNav({ active, onNav }: { active: string; onNav: (id: string) => void }) {
  return (
    <nav id="compass-nav" aria-label="Section Navigation">
      {NAV_SECTIONS.map(s => (
        <button
          key={s.id}
          className={`nav-dot${active === s.id ? ' active' : ''}`}
          data-label={s.label}
          aria-label={`Go to ${s.label}`}
          onClick={() => onNav(s.id)}
        />
      ))}
    </nav>
  );
}


/* ================================================================
   SECTION 1 — LANDING
   ================================================================ */
function LandingSection() {
  const [bgIdx, setBgIdx] = useState(0);
  const heroImages = [
    '/img/Hero/hero-1.png',
    '/img/Hero/hero-2.png',
    '/img/Hero/hero-3.png',
    '/img/Hero/hero-4.png',
    '/img/Hero/hero-5.jpg',
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setBgIdx((prev) => (prev + 1) % heroImages.length);
    }, 7000); // Change image every 7 seconds
    return () => clearInterval(interval);
  }, [heroImages.length]);

  return (
    <section id="landing" className="chronicle-section">
      <div className="landing-slideshow">
        {heroImages.map((src, i) => (
          <div
            key={src}
            className={`landing-slide ${i === bgIdx ? 'active' : ''}`}
            style={{ backgroundImage: `url('${src}')` }}
          />
        ))}
        <div className="landing-bg-overlay" />
      </div>
      <div className="landing-scanlines" />
      {(['tl', 'tr', 'bl', 'br'] as const).map(c => <div key={c} className={`corner-ornament ${c}`} />)}
      <div className="landing-content">
        <div className="landing-rule">
          <div className="landing-rule-line" />
          <span className="landing-rule-diamond">◆</span>
          <div className="landing-rule-line" />
        </div>
        <h1 className="landing-title">Chronicle</h1>
        <div className="landing-rule">
          <div className="landing-rule-line" />
          <span className="landing-rule-diamond">◆</span>
          <div className="landing-rule-line" />
        </div>
        <div className="landing-name-block">
          <div className="landing-name">Sayum Dey</div>
          <div className="landing-role-row">
            <span className="landing-role">Game Developer</span>
            <div className="landing-role-sep" />
            <span className="landing-role">World Builder</span>
          </div>
        </div>
        <div className="landing-scroll">
          <span>Enter the world</span>
          <div className="scroll-line" />
        </div>
      </div>
    </section>
  );
}

/* ================================================================
   SECTION 2 — ABOUT (ARTHUR'S JOURNAL)
   ================================================================ */
function AboutSection() {
  const [bountyClaimed, setBountyClaimed] = useState(false);

  const handleDownload = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    setBountyClaimed(true);

    // Trigger download programmatically
    const link = document.createElement('a');
    link.href = '/resume/resume 1.pdf';
    link.download = 'Sayum_Dey_Resume.pdf';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    // Hide after 3.5 seconds
    setTimeout(() => {
      setBountyClaimed(false);
    }, 3500);
  };

  return (
    <section id="about" className="chronicle-section case-file-section">
      <div className="about-bg-atmosphere">
        <div className="dust-particles" />
      </div>

      {bountyClaimed && (
        <div className="bounty-popup">
          <div className="bounty-popup-bg" />
          <div className="bounty-popup-content">
            <div className="bounty-star">✦</div>
            <div className="bounty-title">Bounty Claimed</div>
            <div className="bounty-subtitle">Dossier Transferred to Ledger</div>
          </div>
        </div>
      )}
      <div className="case-file-container">
        <div className="section-header reveal">
          <div className="section-eyebrow">Chapter II</div>
          <h2 className="section-title">The Dossier</h2>
        </div>
        
        <div className="case-file-wrapper reveal">
          <div className="case-file-stamp">CONFIDENTIAL</div>
          
          <div className="case-file-dossier">
            <div className="dossier-spine" />
            
            {/* LEFT PAGE */}
            <div className="case-file-page-left">
              <div className="poster-aged-overlay" />
              {/* Removed flex: 1 to prevent empty space around poster */}
              <div className="wanted-poster" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', width: '100%', margin: 'auto 0' }}>
                <div style={{ position: 'relative', width: '100%', maxWidth: '360px', display: 'flex' }}>
                  <Image src="/img/profile.jpeg" alt="Sayum Dey" width={400} height={520} style={{ width: '100%', height: 'auto', objectFit: 'contain', filter: 'sepia(0.4) contrast(1.1) brightness(0.9) drop-shadow(0 15px 40px rgba(0,0,0,0.9))' }} priority />
                </div>
              </div>
              <a href="/resume/resume 1.pdf" onClick={handleDownload} className="resume-dl-btn">
                <span>✦ Claim Bounty — Download CV</span>
              </a>
              <div className="dossier-page-num left">I</div>
            </div>
            
            {/* RIGHT PAGE */}
            <div className="case-file-page-right">
              <div className="dossier-lines" />
              <div className="dossier-date">2026</div>
              <h3 className="dossier-heading">Sayum Dey</h3>
              <div className="dossier-entry">
                <div className="dossier-entry-label">Identity</div>
                <p className="dossier-text">Game Developer. I focus on building strong story concepts, engaging gameplay mechanics, and core ideas, bringing them to life with programming.</p>
              </div>
              <div className="dossier-entry">
                <div className="dossier-entry-label">Experience</div>
                <p className="dossier-text">I didn&apos;t learn my trade by just sitting back and watching tutorials. I gained my experience out in the field — by actually building, troubleshooting, and finishing games.</p>
              </div>
              <div className="dossier-entry">
                <div className="dossier-entry-label">Philosophy</div>
                <p className="dossier-text">The work is never truly finished. I am still learning, still adapting, and always striving to become a better developer with every single project I touch.</p>
              </div>
              <div className="dossier-entry">
                <div className="dossier-entry-label">Known Arsenal</div>
                <div className="dossier-tags">
                  {['Unity Engine', 'C#', 'Git', 'Game Design', 'Level Design', 'UI / UX', 'Sound Design', 'Mobile Dev'].map(t => (
                    <span key={t} className="journal-tag">[ {t.toUpperCase()} ]</span>
                  ))}
                </div>
              </div>
              <div className="dossier-page-num right">II</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ================================================================
   SECTION 3 — PROJECTS (DEAD EYE MISSION BOARD)
   ================================================================ */
function WaxSeal({ color }: { color: string }) {
  return (
    <div className="wax-seal">
      <svg viewBox="0 0 44 44">
        <circle cx="22" cy="22" r="20" fill={color} opacity="0.88" />
        <circle cx="22" cy="22" r="15" fill="none" stroke="rgba(212,196,154,0.25)" strokeWidth="0.5" />
        <text x="22" y="27" textAnchor="middle" fill="rgba(212,196,154,0.75)" fontSize="11" fontFamily="serif">✦</text>
      </svg>
    </div>
  );
}

function CardPin({ color }: { color: string }) {
  return (
    <div className="card-pin">
      <svg viewBox="0 0 14 14">
        <circle cx="7" cy="4" r="4" fill={color} />
        <line x1="7" y1="8" x2="7" y2="14" stroke={color} strokeWidth="1.5" />
      </svg>
    </div>
  );
}

/* Lightbox modal */
function Lightbox({ images, startIdx, onClose }: { images: string[]; startIdx: number; onClose: () => void }) {
  const [idx, setIdx] = useState(startIdx);

  const prev = (e: React.MouseEvent) => { e.stopPropagation(); setIdx(i => (i - 1 + images.length) % images.length); };
  const next = (e: React.MouseEvent) => { e.stopPropagation(); setIdx(i => (i + 1) % images.length); };

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') setIdx(i => (i - 1 + images.length) % images.length);
      if (e.key === 'ArrowRight') setIdx(i => (i + 1) % images.length);
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [images.length, onClose]);

  return (
    <div className="lightbox-overlay" onClick={onClose}>
      <div className="lightbox-inner" onClick={e => e.stopPropagation()}>
        <button className="lightbox-close" onClick={onClose} aria-label="Close">
          <span style={{ marginRight: '4px' }}>CLOSE</span> ✕
        </button>
        <div className="lightbox-img-wrap">
          {images.map((img, i) => (
            <Image
              key={img}
              src={img}
              alt={`Screenshot ${i + 1}`}
              fill
              sizes="100vw"
              style={{ objectFit: 'contain', opacity: idx === i ? 1 : 0, transition: 'opacity 0.4s ease' }}
            />
          ))}
        </div>
        {images.length > 1 && (
          <>
            <button className="lightbox-nav lightbox-prev" onClick={prev}>‹</button>
            <button className="lightbox-nav lightbox-next" onClick={next}>›</button>
            <div className="lightbox-dots">
              {images.map((_, i) => (
                <button key={i} className={`lightbox-dot${i === idx ? ' active' : ''}`} onClick={e => { e.stopPropagation(); setIdx(i); }} />
              ))}
            </div>
          </>
        )}
        <div className="lightbox-counter">{idx + 1} / {images.length}</div>
      </div>
    </div>
  );
}

function ProjectCard({ p, index }: { p: typeof PROJECTS[0]; index: number }) {
  const [imgIdx, setImgIdx] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  useEffect(() => {
    if (p.images.length <= 1 || !isHovered) return;
    const interval = setInterval(() => {
      setImgIdx(i => (i + 1) % p.images.length);
    }, 2000);
    return () => clearInterval(interval);
  }, [p.images.length, isHovered]);

  return (
    <>
      {lightboxOpen && (
        <Lightbox images={p.images} startIdx={imgIdx} onClose={() => setLightboxOpen(false)} />
      )}
      <div className={`project-card reveal reveal-d${index + 1}${p.comingSoon ? ' coming-soon' : ''}`} onMouseEnter={() => setIsHovered(true)} onMouseLeave={() => setIsHovered(false)}>
        <CardPin color={p.pinColor} />

        {/* Gallery — click opens lightbox */}
        <div className="card-gallery" onClick={() => setLightboxOpen(true)} style={{ cursor: 'zoom-in' }}>
          {p.images.map((img, i) => (
            <Image
              key={img}
              src={img}
              alt={`${p.title} screenshot ${i + 1}`}
              fill
              sizes="(max-width:768px) 100vw, 380px"
              style={{ objectFit: 'cover', opacity: imgIdx === i ? 1 : 0, transition: 'opacity 0.8s ease' }}
            />
          ))}

          {/* Hover expand hint */}
          <div className="gallery-expand-hint">
            <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" width="16" height="16">
              <path d="M3 8V3h5M17 8V3h-5M3 12v5h5M17 12v5h-5" />
            </svg>
            <span>View</span>
          </div>

          {/* Gallery dots */}
          {p.images.length > 1 && (
            <div className="gallery-dots">
              {p.images.map((_, i) => (
                <div key={i} className={`gallery-dot${i === imgIdx ? ' active' : ''}`} />
              ))}
            </div>
          )}

          <div className="card-thumb-grad" />
        </div>

        <WaxSeal color={p.sealColor} />

        <div className="card-body">
          <div className="card-top-rule">
            <div className="card-top-rule-line" />
            <div className="card-genre">{p.genre}</div>
          </div>
          <h3 className="card-title">{p.title}</h3>
          <p className="card-desc">{p.desc}</p>
          <div className="card-divider" />
          <div className="card-tags">
            {p.tags.map(t => <span key={t} className="card-tag">{t}</span>)}
          </div>
          {/* RDR2-themed status stamp */}
          <div className={`card-status-stamp ${p.status}`}>
            {p.status === 'completed' ? '— Completed —' : '— In Development —'}
          </div>
        </div>
      </div>
    </>
  );
}

function ProjectsSection() {
  return (
    <section id="projects" className="chronicle-section">
      <div style={{ padding: '5rem 2rem' }}>
        <div className="section-header reveal">
          <div className="section-eyebrow">Chapter III</div>
          <h2 className="section-title">The Missions</h2>
        </div>
        <div className="mission-board">
          <div className="project-cards">
            {PROJECTS.map((p, i) => <ProjectCard key={p.id} p={p} index={i} />)}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ================================================================
   SECTION 4 — SKILLS (NO BARS — CHIP CLOUDS + QUESTS)
   ================================================================ */
function SkillsSection() {
  return (
    <section id="skills" className="chronicle-section">
      <div style={{ padding: '5rem 2rem' }}>
        <div className="section-header reveal">
          <div className="section-eyebrow">Chapter IV</div>
          <h2 className="section-title">Character Stats</h2>
        </div>
        <div className="stat-sheet reveal">
          <div className="stat-sheet-header">
            <div className="stat-name">SAYUM DEY</div>
            <div className="stat-alias">Class: Game Developer &nbsp;·&nbsp; Specialisation: Horror &amp; Casual</div>
          </div>

          {/* Skills as chips */}
          <div className="skills-grid">
            {SKILL_CATS.map(cat => (
              <div key={cat.title}>
                <div className="skill-cat-title">{cat.title}</div>
                <div className="skill-tags">
                  {cat.skills.map(s => <div key={s} className="skill-chip">{s}</div>)}
                </div>
              </div>
            ))}
          </div>

          {/* Quest Completed */}
          <div className="quests-divider" />
          <div className="quests-label">Quests Completed</div>
          <div className="quests-row">
            {QUESTS.map(q => (
              <div key={q.name} className="quest-card">
                <div className="quest-icon-wrap">{q.icon}</div>
                <div className="quest-details">
                  <div className="quest-num">{q.count}</div>
                  <div className="quest-desc">{q.name}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ================================================================
   SECTION 5 — CONTACT (CAMP LEDGER)
   ================================================================ */
function ContactSection() {
  const [sent, setSent] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [form, setForm] = useState({ name: '', alias: '', message: '' });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.message || isSubmitting) return;

    setIsSubmitting(true);
    try {
      await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          access_key: 'c73227ae-553a-4864-8c06-a07a88ad5e88',
          name: form.name,
          Alias: form.alias || 'Unknown',
          message: form.message,
          subject: `New dispatch from ${form.name}`
        })
      });
      setSent(true);
      setForm({ name: '', alias: '', message: '' });
      setTimeout(() => setSent(false), 3500);
    } catch (err) {
      console.error(err);
      alert('Failed to send dispatch. The telegraph lines might be down.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="chronicle-section">
      {sent && (
        <div className="bounty-popup">
          <div className="bounty-popup-bg" />
          <div className="bounty-popup-content">
            <div className="bounty-star" style={{ color: 'var(--war-red)' }}>✉</div>
            <div className="bounty-title">Dispatch Sent</div>
            <div className="bounty-subtitle">The camp has received your wire</div>
          </div>
        </div>
      )}
      <div style={{ padding: '5rem 2rem' }}>
        <div className="ledger-wrap">
          <div className="section-header reveal">
            <div className="section-eyebrow">Chapter V</div>
            <h2 className="section-title">Dispatch a Letter</h2>
          </div>

          <p className="reveal" style={{ textAlign: 'center', fontFamily: 'var(--font-body)', fontSize: '0.78rem', lineHeight: 1.8, color: 'var(--parchment-muted)', marginBottom: '0.25rem', fontWeight: 300 }}>
            The camp is always open to new hands. Leave word — it will reach.
          </p>

          <form className="ledger-book reveal" onSubmit={handleSubmit}>
            <div className="ledger-header">
              <div className="ledger-title-main">Camp Contribution Ledger</div>
              <div className="ledger-title-sub">Correspondence Record · Dutch Van der Linde Gang</div>
            </div>

            <div className="ledger-body">
              <div className="ledger-row">
                <div className="ledger-col">
                  <div className="ledger-field-label">From — Name</div>
                  <input id="contact-name" className="ledger-input" type="text" placeholder="Your name, stranger" value={form.name} onChange={e => setForm(f => ({ ...f, name: e.target.value }))} disabled={isSubmitting} />
                </div>
                <div className="ledger-col">
                  <div className="ledger-field-label">Known As — Alias</div>
                  <input id="contact-alias" className="ledger-input" type="text" placeholder="Handle or alias" value={form.alias} onChange={e => setForm(f => ({ ...f, alias: e.target.value }))} disabled={isSubmitting} />
                </div>
              </div>
              <div className="ledger-field-label">Wire — Message</div>
              <textarea id="contact-message" className="ledger-textarea" placeholder="Write your message here… collaboration, work, or just a dispatch from the frontier." value={form.message} onChange={e => setForm(f => ({ ...f, message: e.target.value }))} disabled={isSubmitting} />
              <button id="contact-send-btn" type="submit" className="camp-btn" disabled={isSubmitting}>
                <span>{isSubmitting ? '✦ Sending Wire... ✦' : (sent ? '✦ Much Obliged, Stranger ✦' : '✦ Contribute to the Camp Box ✦')}</span>
              </button>
            </div>

            <div className="ledger-footer">
              <span className="ledger-footer-note">All contributions kept with honour</span>
            </div>
          </form>

          <div className="contact-links reveal">
            <a href="mailto:deysayum4@gmail.com" className="contact-link">✦ Mail</a>
            <a href="https://www.linkedin.com/in/sayum-dey-817306389/" target="_blank" rel="noopener noreferrer" className="contact-link">✦ LinkedIn</a>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ================================================================
   ROOT PAGE
   ================================================================ */
export default function ChroniclePortfolio() {
  const [loaded, setLoaded] = useState(false);
  const [activeSection, setActiveSection] = useState('landing');
  const [chapter, setChapter] = useState<{ label: string; title: string } | null>(null);
  const prevSection = useRef('landing');

  const CHAPTERS: Record<string, { label: string; title: string }> = {
    about: { label: 'Chapter II', title: 'The Dossier' },
    projects: { label: 'Chapter III', title: 'The Missions' },
    skills: { label: 'Chapter IV', title: 'Character Stats' },
    contact: { label: 'Chapter V', title: 'Camp Dispatch' },
  };

  useEffect(() => {
    const obs = new IntersectionObserver(
      entries => {
        entries.forEach(e => {
          if (e.isIntersecting && e.intersectionRatio > 0.25) {
            const id = e.target.id;
            if (id !== prevSection.current) {
              setActiveSection(id);
              if (CHAPTERS[id]) setChapter(CHAPTERS[id]);
              prevSection.current = id;
            }
          }
        });
      },
      { threshold: 0.25 }
    );
    NAV_SECTIONS.forEach(s => { const el = document.getElementById(s.id); if (el) obs.observe(el); });
    return () => obs.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (!loaded) return;
    const obs = new IntersectionObserver(
      entries => entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible'); }),
      { threshold: 0.1 }
    );
    document.querySelectorAll('.reveal').forEach(el => obs.observe(el));
    return () => obs.disconnect();
  }, [loaded]);

  const scrollTo = useCallback((id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  }, []);

  return (
    <>
      <LoadingScreen onDone={() => setLoaded(true)} />
      <CustomCursor />
      <div id="film-grain" aria-hidden="true" />
      <div id="vignette" aria-hidden="true" />
      <ChapterScreen chapter={chapter} />
      <WeaponWheel onNav={scrollTo} />
      <CompassNav active={activeSection} onNav={scrollTo} />

      <main>
        <LandingSection />
        <AboutSection />
        <ProjectsSection />
        <SkillsSection />
        <ContactSection />
      </main>

      <footer>
        <div className="footer-rule">
          <div className="footer-rule-line" />
          <span style={{ color: 'var(--crimson)', fontSize: '0.5rem' }}>◆</span>
          <div className="footer-rule-line" />
        </div>
        <p>Sayum Dey &nbsp;·&nbsp; The Chronicle &nbsp;·&nbsp; Game Developer &nbsp;·&nbsp; World Builder</p>

        <div style={{
          marginTop: '2.5rem',
          padding: '1.2rem',
          borderTop: '1px solid rgba(139, 26, 26, 0.2)',
          borderBottom: '1px solid rgba(139, 26, 26, 0.2)',
          background: 'linear-gradient(90deg, transparent, rgba(139, 26, 26, 0.05), transparent)',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '0.6rem'
        }}>
          <p style={{ fontSize: '0.85rem', color: 'var(--parchment)', display: 'flex', alignItems: 'center', gap: '0.4rem', letterSpacing: '0.05em', textTransform: 'uppercase', margin: 0 }}>
            <span style={{ color: 'var(--war-red)' }}>✦</span>
            Built with Whiskey & a Goddamn Plan by
            <a href="https://www.linkedin.com/in/shubham-alandkar-81716329a/" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--parchment)', fontWeight: 600, borderBottom: '1px solid var(--crimson)', textDecoration: 'none', transition: 'all 0.2s ease', padding: '0 0.1rem' }} onMouseEnter={(e) => { e.currentTarget.style.color = 'var(--war-red)'; e.currentTarget.style.borderBottomColor = 'var(--war-red-glow)'; }} onMouseLeave={(e) => { e.currentTarget.style.color = 'var(--parchment)'; e.currentTarget.style.borderBottomColor = 'var(--crimson)'; }}>
              Shubham
            </a>
            <span style={{ color: 'var(--war-red)' }}>✦</span>
          </p>
          <p style={{ fontSize: '0.75rem', color: 'var(--parchment-muted)', fontStyle: 'italic', margin: 0, letterSpacing: '0.08em' }}>
            &quot;Just have a little FAITH!&quot;
          </p>
        </div>
      </footer>
    </>
  );
}
