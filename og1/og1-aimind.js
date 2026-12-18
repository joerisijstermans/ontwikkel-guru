(function() {
  if (!document.getElementById('og1-fonts')) {
    const l = document.createElement('link');
    l.id = 'og1-fonts'; l.rel = 'stylesheet';
    l.href = 'https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&display=swap';
    document.head.appendChild(l);
  }

  const CSS = `
@import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&display=swap');
:root {
  --navy:         #182145;
  --navy-deep:    #0d1630;
  --indigo:       #5C4FF6;
  --indigo-light: #7c72f8;
  --sand:         #DDD1C4;
  --sand-light:   #eceae1;
  --warm-white:   #F8F7F3;
  --white:        #ffffff;
  --text-dark:    #0d1526;
  --text-mid:     #4a5568;
  --radius-sm:    8px;
  --radius-md:    16px;
  --radius-lg:    24px;
  --radius-xl:    40px;
  --shadow-card:  0 4px 24px rgba(13,22,48,0.08);
  --shadow-hover: 0 12px 48px rgba(13,22,48,0.16);
  --transition:   0.25s cubic-bezier(0.4,0,0.2,1);
  --container-max:1200px;
  --section-pad:  100px;
}
og1-aimind { display: block; font-family: 'Inter', system-ui, sans-serif; }
og1-aimind * { box-sizing: border-box; margin: 0; padding: 0; }
og1-aimind img { max-width: 100%; display: block; }
og1-aimind a { text-decoration: none; color: inherit; }
og1-aimind ul { list-style: none; }
og1-aimind button { cursor: pointer; font-family: inherit; border: none; background: none; }

.og1-container { max-width: var(--container-max); margin: 0 auto; padding: 0 2rem; }
.og1-section    { padding: var(--section-pad) 0; }
.og1-eyebrow    { display: block; font-size: 0.75rem; font-weight: 700; letter-spacing: 0.12em; text-transform: uppercase; color: var(--indigo); margin-bottom: 1rem; }
.og1-display-md { font-size: clamp(1.6rem,3vw,2.5rem); font-weight: 700; line-height: 1.2; letter-spacing: -0.02em; }
.og1-section-header { text-align: center; margin-bottom: 4rem; }
.og1-section-header h2 { margin-bottom: 1rem; }
.og1-section-header p  { max-width: 560px; margin: 0 auto; font-size: 1.05rem; }

.og1-btn {
  display: inline-flex; align-items: center; gap: 0.5rem;
  padding: 14px 28px; border-radius: var(--radius-xl);
  font-family: 'Inter', sans-serif; font-size: 0.95rem; font-weight: 600;
  cursor: pointer; border: 2px solid transparent; transition: var(--transition);
  white-space: nowrap; text-decoration: none;
}
.og1-btn-primary { background: var(--indigo); color: var(--white); }
.og1-btn-primary:hover { background: var(--indigo-light); transform: translateY(-2px); }
.og1-btn-outline { background: transparent; color: var(--white); border-color: rgba(255,255,255,0.35); }
.og1-btn-outline:hover { border-color: var(--white); background: rgba(255,255,255,0.08); }
.og1-btn-outline-dark { background: transparent; color: var(--navy); border-color: rgba(24,33,69,0.25); }
.og1-btn-outline-dark:hover { border-color: var(--navy); background: rgba(24,33,69,0.05); }
.og1-btn-lg { padding: 16px 36px; font-size: 1rem; }
.og1-btn svg { width: 18px; height: 18px; flex-shrink: 0; }

/* ════════════ BACK LINK ════════════ */
.og1m-back {
  display: inline-flex; align-items: center; gap: 8px;
  color: rgba(255,255,255,0.45); font-size: 0.85rem; font-weight: 500;
  padding: 28px 0 0; transition: var(--transition);
}
.og1m-back:hover { color: rgba(255,255,255,0.85); }
.og1m-back svg { width: 16px; height: 16px; }

/* ════════════ HERO ════════════ */
.og1m-hero { background: var(--navy); padding-bottom: 80px; position: relative; overflow: hidden; }
.og1m-hero-bg { position: absolute; inset: 0; pointer-events: none; }
.og1m-orb-1 { position: absolute; width: 700px; height: 700px; border-radius: 50%; background: var(--indigo); filter: blur(110px); opacity: 0.11; top: -250px; right: -150px; }
.og1m-orb-2 { position: absolute; width: 400px; height: 400px; border-radius: 50%; background: #1a4a2e; filter: blur(80px); opacity: 0.15; bottom: -120px; left: -80px; }
.og1m-hero-grid { position: absolute; inset: 0; background-image: linear-gradient(rgba(255,255,255,0.025) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.025) 1px, transparent 1px); background-size: 60px 60px; }
.og1m-hero-inner { position: relative; z-index: 1; max-width: 820px; padding-top: 64px; }

.og1m-partner-badge {
  display: inline-flex; align-items: center; gap: 10px;
  background: rgba(255,255,255,0.07); border: 1px solid rgba(255,255,255,0.13);
  padding: 8px 18px; border-radius: 100px; margin-bottom: 2rem;
}
.og1m-partner-sep { color: rgba(255,255,255,0.3); font-size: 0.85rem; font-weight: 300; }
.og1m-partner-name { color: rgba(255,255,255,0.72); font-size: 0.8rem; font-weight: 600; letter-spacing: 0.03em; }

.og1m-brand { margin-bottom: 1.5rem; line-height: 1; }
.og1m-brand-name {
  font-size: clamp(5rem, 12vw, 9rem); font-weight: 900;
  color: var(--white); letter-spacing: -0.04em; line-height: 1;
  background: linear-gradient(135deg, #fff 40%, rgba(124,114,248,0.9) 100%);
  -webkit-background-clip: text; -webkit-text-fill-color: transparent; background-clip: text;
}

.og1m-hero-tagline { font-size: clamp(1.2rem, 3vw, 1.75rem); font-weight: 700; color: rgba(255,255,255,0.8); letter-spacing: -0.02em; margin-bottom: 1.5rem; line-height: 1.35; }
.og1m-hero-lead { color: rgba(255,255,255,0.6); font-size: 1.1rem; line-height: 1.75; max-width: 600px; margin-bottom: 2.5rem; }

.og1m-urgency { display: flex; align-items: center; gap: 20px; flex-wrap: wrap; margin-bottom: 2.5rem; }
.og1m-urgency-pill {
  display: inline-flex; align-items: center; gap: 8px;
  background: rgba(92,79,246,0.18); border: 1px solid rgba(92,79,246,0.4);
  color: var(--indigo-light); padding: 8px 16px; border-radius: 100px;
  font-size: 0.85rem; font-weight: 700;
}
.og1m-urgency-dot { width: 7px; height: 7px; border-radius: 50%; background: var(--indigo-light); animation: og1m-pulse 2s ease-in-out infinite; flex-shrink: 0; }
@keyframes og1m-pulse { 0%,100% { opacity:1; transform:scale(1); } 50% { opacity:0.4; transform:scale(0.8); } }
.og1m-open-date { color: rgba(255,255,255,0.45); font-size: 0.9rem; }
.og1m-open-date strong { color: rgba(255,255,255,0.82); }

.og1m-hero-actions { display: flex; gap: 1rem; flex-wrap: wrap; margin-bottom: 3.5rem; }

.og1m-hero-stats { display: flex; gap: 2.5rem; flex-wrap: wrap; padding-top: 2.5rem; border-top: 1px solid rgba(255,255,255,0.08); }
.og1m-hero-stat-num { font-size: 1.75rem; font-weight: 900; color: var(--white); letter-spacing: -0.03em; display: block; }
.og1m-hero-stat-num span { color: var(--indigo-light); font-size: 1rem; font-weight: 600; }
.og1m-hero-stat-lbl { font-size: 0.78rem; color: rgba(255,255,255,0.4); display: block; margin-top: 3px; }

/* ════════════ VOOR WIE ════════════ */
.og1m-voor-wie { background: var(--warm-white); }
.og1m-voor-wie-grid { display: grid; grid-template-columns: repeat(3,1fr); gap: 1.5rem; }
.og1m-vw-card {
  background: var(--white); border-radius: var(--radius-md);
  padding: 2rem; border: 1px solid rgba(0,0,0,0.06);
  position: relative; overflow: hidden; transition: var(--transition);
}
.og1m-vw-card:hover { box-shadow: var(--shadow-hover); transform: translateY(-3px); }
.og1m-vw-card::before { content: ''; position: absolute; top: 0; left: 0; right: 0; height: 3px; background: var(--indigo); }
.og1m-vw-icon { width: 48px; height: 48px; border-radius: 12px; background: rgba(92,79,246,0.1); color: var(--indigo); display: flex; align-items: center; justify-content: center; margin-bottom: 1.25rem; font-size: 1.3rem; }
.og1m-vw-card h3 { font-size: 1rem; font-weight: 700; color: var(--navy); margin-bottom: 0.6rem; }
.og1m-vw-card p { color: var(--text-mid); font-size: 0.9rem; line-height: 1.65; }

/* ════════════ FASEN ════════════ */
.og1m-fasen { background: var(--navy); }
.og1m-fasen-header { text-align: center; margin-bottom: 4rem; }
.og1m-fasen-header h2 { color: var(--white); margin-bottom: 1rem; }
.og1m-fasen-header p { color: rgba(255,255,255,0.55); max-width: 540px; margin: 0 auto; font-size: 1.05rem; }

.og1m-fase {
  display: grid; grid-template-columns: 100px 1fr;
  gap: 2rem; align-items: start; position: relative;
}
.og1m-fase-num-col { display: flex; flex-direction: column; align-items: center; padding-top: 4px; }
.og1m-fase-num {
  width: 48px; height: 48px; border-radius: 50%;
  background: var(--indigo); color: white;
  font-size: 0.95rem; font-weight: 800;
  display: flex; align-items: center; justify-content: center;
  flex-shrink: 0; box-shadow: 0 0 24px rgba(92,79,246,0.4); z-index: 1;
}
.og1m-fase-line {
  width: 2px; flex: 1; background: rgba(92,79,246,0.25);
  margin-top: 12px; min-height: 60px;
}
.og1m-fase-body {
  background: rgba(255,255,255,0.05); border: 1px solid rgba(255,255,255,0.09);
  border-radius: var(--radius-md); padding: 2rem; margin-bottom: 0;
}
.og1m-fase-tag { font-size: 0.72rem; font-weight: 700; letter-spacing: 0.1em; text-transform: uppercase; color: var(--sand); margin-bottom: 0.75rem; display: block; opacity: 0.75; }
.og1m-fase-body h3 { font-size: 1.3rem; font-weight: 800; color: var(--white); margin-bottom: 0.75rem; }
.og1m-fase-body > p { color: rgba(255,255,255,0.6); font-size: 0.95rem; line-height: 1.7; margin-bottom: 1.5rem; }
.og1m-fase-items { display: flex; flex-direction: column; gap: 9px; }
.og1m-fase-item { display: flex; align-items: flex-start; gap: 10px; color: rgba(255,255,255,0.78); font-size: 0.9rem; line-height: 1.5; }
.og1m-fase-check { width: 20px; height: 20px; border-radius: 50%; background: rgba(92,79,246,0.25); color: var(--indigo-light); font-size: 0.7rem; display: flex; align-items: center; justify-content: center; flex-shrink: 0; margin-top: 1px; }
.og1m-fase-price { margin-top: 1.75rem; padding-top: 1.25rem; border-top: 1px solid rgba(255,255,255,0.1); display: flex; align-items: center; justify-content: space-between; gap: 1rem; flex-wrap: wrap; }
.og1m-fase-price-num { font-size: 1.5rem; font-weight: 900; color: var(--white); }
.og1m-fase-price-num sub { font-size: 0.85rem; font-weight: 500; color: rgba(255,255,255,0.35); letter-spacing: 0; vertical-align: baseline; margin-left: 4px; }
.og1m-fase-price-when { font-size: 0.8rem; color: rgba(255,255,255,0.35); line-height: 1.5; max-width: 220px; text-align: right; }

.og1m-fasen-spacer { height: 40px; display: flex; align-items: stretch; padding-left: 50px; }
.og1m-fasen-spacer-line { width: 2px; background: rgba(92,79,246,0.25); }

.og1m-besluit {
  display: grid; grid-template-columns: 100px 1fr; gap: 2rem;
  margin-bottom: 0;
}
.og1m-besluit-col { display: flex; justify-content: center; padding-top: 8px; }
.og1m-besluit-icon {
  width: 32px; height: 32px; border-radius: 50%;
  background: rgba(92,79,246,0.25); border: 1px solid rgba(92,79,246,0.4);
  display: flex; align-items: center; justify-content: center;
}
.og1m-besluit-body {
  background: rgba(92,79,246,0.1); border: 1px solid rgba(92,79,246,0.25);
  border-radius: var(--radius-md); padding: 1.25rem 1.75rem;
  margin-bottom: 0;
}
.og1m-besluit-body p { color: rgba(255,255,255,0.75); font-size: 0.9rem; line-height: 1.65; }
.og1m-besluit-body strong { color: var(--white); }

/* ════════════ PRIJS ════════════ */
.og1m-prijs { background: var(--warm-white); }
.og1m-prijs-inner { display: grid; grid-template-columns: 1fr 1fr; gap: 2rem; align-items: start; }

.og1m-prijs-card { background: var(--navy); border-radius: var(--radius-lg); padding: 2.5rem; }
.og1m-prijs-pilot-label { font-size: 0.72rem; font-weight: 700; letter-spacing: 0.1em; text-transform: uppercase; color: var(--sand); margin-bottom: 1rem; display: block; opacity: 0.7; }
.og1m-prijs-amount { font-size: clamp(2.5rem, 6vw, 3.5rem); font-weight: 900; color: var(--white); letter-spacing: -0.04em; line-height: 1; }
.og1m-prijs-excl { font-size: 0.85rem; color: rgba(255,255,255,0.35); margin-top: 0.4rem; margin-bottom: 1.75rem; }
.og1m-prijs-includes { display: flex; flex-direction: column; gap: 10px; margin-bottom: 1.75rem; }
.og1m-incl-item { display: flex; align-items: center; gap: 10px; color: rgba(255,255,255,0.78); font-size: 0.9rem; }
.og1m-incl-check { color: #4ade80; font-size: 0.85rem; font-weight: 700; flex-shrink: 0; }
.og1m-prijs-sep { border: none; border-top: 1px solid rgba(255,255,255,0.1); margin: 1.5rem 0; }
.og1m-prijs-apart strong { color: rgba(255,255,255,0.65); display: block; font-size: 0.8rem; font-weight: 700; letter-spacing: 0.04em; text-transform: uppercase; margin-bottom: 0.5rem; }
.og1m-prijs-apart p { color: rgba(255,255,255,0.45); font-size: 0.85rem; line-height: 1.65; }

.og1m-prijs-breakdown { background: var(--white); border-radius: var(--radius-lg); padding: 2.5rem; border: 1px solid rgba(0,0,0,0.07); }
.og1m-prijs-breakdown h3 { font-size: 1.1rem; font-weight: 700; color: var(--navy); margin-bottom: 0.5rem; }
.og1m-prijs-breakdown > p { color: var(--text-mid); font-size: 0.9rem; line-height: 1.6; margin-bottom: 1.75rem; }
.og1m-prijs-row { display: flex; align-items: center; justify-content: space-between; padding: 13px 0; border-bottom: 1px solid rgba(0,0,0,0.06); font-size: 0.9rem; gap: 1rem; }
.og1m-prijs-row:last-child { border-bottom: none; }
.og1m-prijs-row-label { color: var(--text-mid); }
.og1m-prijs-row-price { font-weight: 700; color: var(--navy); flex-shrink: 0; }
.og1m-prijs-total { background: rgba(92,79,246,0.07); border-radius: var(--radius-sm); padding: 1.25rem; margin-top: 0.75rem; display: flex; align-items: center; justify-content: space-between; }
.og1m-prijs-total-label { font-weight: 700; color: var(--navy); font-size: 0.95rem; }
.og1m-prijs-total-price { font-size: 1.3rem; font-weight: 900; color: var(--indigo); }
.og1m-prijs-spots-note { display: flex; align-items: center; gap: 10px; background: rgba(92,79,246,0.07); border: 1px solid rgba(92,79,246,0.18); border-radius: var(--radius-sm); padding: 12px 16px; margin-top: 1.5rem; }
.og1m-prijs-spots-dot { width: 8px; height: 8px; border-radius: 50%; background: var(--indigo); flex-shrink: 0; }
.og1m-prijs-spots-note p { font-size: 0.85rem; color: var(--indigo); font-weight: 600; }

/* ════════════ PARTNERS ════════════ */
.og1m-partners { background: var(--navy-deep); }
.og1m-partners-header { text-align: center; margin-bottom: 4rem; }
.og1m-partners-header h2 { color: var(--white); margin-bottom: 1rem; }
.og1m-partners-header p { color: rgba(255,255,255,0.55); font-size: 1.05rem; }
.og1m-partners-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 2rem; }
.og1m-partner-card { background: rgba(255,255,255,0.05); border: 1px solid rgba(255,255,255,0.1); border-radius: var(--radius-lg); padding: 2.5rem; }
.og1m-partner-co { font-size: 0.72rem; font-weight: 700; letter-spacing: 0.08em; text-transform: uppercase; color: var(--sand); margin-bottom: 1.75rem; display: flex; align-items: center; gap: 8px; opacity: 0.75; }
.og1m-partner-co-dot { width: 7px; height: 7px; border-radius: 50%; flex-shrink: 0; }
.og1m-partner-name { font-size: 1.5rem; font-weight: 800; color: var(--white); margin-bottom: 0.4rem; letter-spacing: -0.02em; }
.og1m-partner-role { font-size: 0.85rem; color: var(--indigo-light); font-weight: 600; margin-bottom: 1.25rem; }
.og1m-partner-desc { color: rgba(255,255,255,0.6); font-size: 0.95rem; line-height: 1.75; margin-bottom: 1.75rem; }
.og1m-partner-tags { display: flex; gap: 8px; flex-wrap: wrap; }
.og1m-partner-tag { padding: 5px 12px; background: rgba(255,255,255,0.07); border: 1px solid rgba(255,255,255,0.11); border-radius: 100px; color: rgba(255,255,255,0.6); font-size: 0.78rem; }
.og1m-partner-link { display: inline-flex; align-items: center; gap: 6px; color: var(--indigo-light); font-size: 0.85rem; font-weight: 600; margin-top: 1.5rem; transition: var(--transition); }
.og1m-partner-link:hover { color: var(--white); }
.og1m-partner-link svg { width: 14px; height: 14px; }
.og1m-partner-photo { width: 80px; height: 80px; border-radius: 50%; object-fit: cover; object-position: center top; margin-bottom: 1.5rem; border: 2px solid rgba(255,255,255,0.15); display: block; }

/* ════════════ AANMELDEN ════════════ */
.og1m-aanmelden { background: var(--navy); position: relative; overflow: hidden; }
.og1m-aanmelden-orb-1 { position: absolute; border-radius: 50%; filter: blur(80px); opacity: 0.22; width: 500px; height: 500px; background: var(--indigo); top: -150px; right: -80px; pointer-events: none; }
.og1m-aanmelden-orb-2 { position: absolute; border-radius: 50%; filter: blur(60px); opacity: 0.1; width: 350px; height: 350px; background: #1a4a2e; bottom: -80px; left: -60px; pointer-events: none; }
.og1m-aanmelden-inner { position: relative; z-index: 1; text-align: center; }
.og1m-aanmelden-badge {
  display: inline-flex; align-items: center; gap: 8px;
  background: rgba(255,255,255,0.07); border: 1px solid rgba(255,255,255,0.13);
  padding: 8px 20px; border-radius: 100px;
  color: rgba(255,255,255,0.7); font-size: 0.8rem; font-weight: 600;
  margin-bottom: 1.75rem;
}
.og1m-aanmelden-inner h2 { color: var(--white); margin-bottom: 1rem; }
.og1m-aanmelden-inner > p { color: rgba(255,255,255,0.6); font-size: 1.05rem; max-width: 540px; margin: 0 auto 2.5rem; line-height: 1.75; }
.og1m-open-info {
  display: inline-flex; align-items: center; gap: 2rem;
  background: rgba(255,255,255,0.06); border: 1px solid rgba(255,255,255,0.11);
  border-radius: var(--radius-md); padding: 1.5rem 2.5rem;
  margin-bottom: 2.5rem;
}
.og1m-open-info-col { display: flex; flex-direction: column; align-items: center; gap: 4px; }
.og1m-open-info-label { color: rgba(255,255,255,0.4); font-size: 0.72rem; font-weight: 700; letter-spacing: 0.08em; text-transform: uppercase; }
.og1m-open-info-val { color: var(--white); font-size: 1.3rem; font-weight: 800; letter-spacing: -0.02em; }
.og1m-open-info-sep { width: 1px; height: 44px; background: rgba(255,255,255,0.12); flex-shrink: 0; }
.og1m-open-info-spots-num { color: var(--indigo-light); font-size: 1.3rem; font-weight: 900; }
.og1m-aanmelden-actions { display: flex; gap: 1rem; justify-content: center; flex-wrap: wrap; margin-bottom: 1.5rem; }
.og1m-aanmelden-note { color: rgba(255,255,255,0.3); font-size: 0.82rem; }

/* ════════════ PIJN ════════════ */
.og1m-pijn { background: var(--sand-light); }
.og1m-pijn-grid { display: grid; grid-template-columns: repeat(3,1fr); gap: 1.5rem; margin-bottom: 2.5rem; }
.og1m-pijn-card { background: var(--white); border-radius: var(--radius-md); padding: 1.75rem 2rem; border: 1px solid rgba(0,0,0,0.06); }
.og1m-pijn-icon { font-size: 1.75rem; margin-bottom: 0.75rem; }
.og1m-pijn-card p { color: var(--text-mid); font-size: 0.95rem; line-height: 1.65; }
.og1m-pijn-cta { text-align: center; font-size: 1.1rem; font-weight: 700; color: var(--navy); }

/* ════════════ OPBRENGST ════════════ */
.og1m-opbrengst { background: var(--navy-deep); }
.og1m-opbrengst-grid { display: grid; grid-template-columns: repeat(3,1fr); gap: 1.5rem; }
.og1m-opbrengst-card { background: rgba(255,255,255,0.05); border: 1px solid rgba(255,255,255,0.09); border-radius: var(--radius-md); padding: 2rem; }
.og1m-opbrengst-num { font-size: 0.7rem; font-weight: 700; letter-spacing: 0.12em; color: var(--sand); opacity: 0.7; margin-bottom: 0.75rem; display: block; }
.og1m-opbrengst-card h3 { font-size: 1.1rem; font-weight: 700; color: var(--white); margin-bottom: 0.6rem; }
.og1m-opbrengst-card p { color: rgba(255,255,255,0.6); font-size: 0.9rem; line-height: 1.65; }

/* ════════════ REVEAL ════════════ */
.og1m-r { opacity: 0; transform: translateY(24px); transition: opacity 0.6s ease, transform 0.6s ease; }
.og1m-r.visible { opacity: 1; transform: none; }
.og1m-r-d1 { transition-delay: 0.1s; }
.og1m-r-d2 { transition-delay: 0.2s; }
.og1m-r-d3 { transition-delay: 0.3s; }

/* ════════════ RESPONSIVE ════════════ */
@media (max-width: 1024px) {
  .og1m-voor-wie-grid { grid-template-columns: 1fr 1fr; }
  .og1m-prijs-inner { grid-template-columns: 1fr; }
  .og1m-partners-grid { grid-template-columns: 1fr; }
}
@media (max-width: 768px) {
  :root { --section-pad: 64px; }
  .og1m-hero-inner { padding-top: 40px; }
  .og1m-brand-name { font-size: clamp(4rem, 18vw, 7rem); }
  .og1m-voor-wie-grid { grid-template-columns: 1fr; }
  .og1m-pijn-grid { grid-template-columns: 1fr; }
  .og1m-opbrengst-grid { grid-template-columns: 1fr; }
  .og1m-fase { grid-template-columns: 72px 1fr; gap: 1rem; }
  .og1m-fase-num { width: 36px; height: 36px; font-size: 0.8rem; }
  .og1m-besluit { grid-template-columns: 72px 1fr; gap: 1rem; }
  .og1m-hero-actions { flex-direction: column; align-items: flex-start; }
  .og1m-hero-stats { gap: 1.5rem; }
  .og1m-open-info { flex-direction: column; gap: 1rem; padding: 1.25rem 2rem; }
  .og1m-open-info-sep { width: 60px; height: 1px; }
}
@media (max-width: 480px) {
  .og1-container { padding: 0 1rem; }
}
`;

  if (!document.getElementById('og1m-styles')) {
    const s = document.createElement('style');
    s.id = 'og1m-styles';
    s.textContent = CSS;
    document.head.appendChild(s);
  }

  class Og1AImind extends HTMLElement {
    connectedCallback() {
      if (this._init) return;
      this._init = true;
      this.style.display = 'block';

      this.innerHTML = `

        <!-- ══ HERO ══ -->
        <section class="og1m-hero">
          <div class="og1m-hero-bg">
            <div class="og1m-orb-1"></div>
            <div class="og1m-orb-2"></div>
            <div class="og1m-hero-grid"></div>
          </div>
          <div class="og1-container">
            <a href="https://www.ontwikkel.guru" class="og1m-back">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M19 12H5M12 5l-7 7 7 7"/></svg>
              Terug naar Ontwikkel Guru
            </a>
            <div class="og1m-hero-inner">

              <div class="og1m-partner-badge og1m-r">
                <span class="og1m-partner-name">Mind Your Step</span>
                <span class="og1m-partner-sep">×</span>
                <span class="og1m-partner-name">Ontwikkel Guru</span>
              </div>

              <div class="og1m-brand og1m-r og1m-r-d1">
                <span class="og1m-brand-name">AI.mind</span>
              </div>

              <p class="og1m-hero-tagline og1m-r og1m-r-d2">Slimmer werken met AI, met oog voor mens en organisatie</p>
              <p class="og1m-hero-lead og1m-r og1m-r-d2">
                AI verandert niet alleen werkprocessen, maar ook rollen, verantwoordelijkheden en de manier waarop mensen samenwerken.
                AI.mind combineert technische implementatie met menselijke en organisatorische begeleiding: één werkproces, met aandacht voor efficiëntie, eigenaarschap en het welzijn van medewerkers.
              </p>

              <div class="og1m-urgency og1m-r og1m-r-d3">
                <div class="og1m-urgency-pill">
                  <div class="og1m-urgency-dot"></div>
                  5 pilotplaatsen beschikbaar
                </div>
                <span class="og1m-open-date">Aanmelden start <strong>1 januari 2027</strong></span>
              </div>

              <div class="og1m-hero-actions og1m-r og1m-r-d3">
                <a href="https://www.ontwikkel.guru/contact" class="og1-btn og1-btn-primary og1-btn-lg">
                  Plan een gratis kennismaking
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
                </a>
                <a href="#fasen" class="og1-btn og1-btn-outline og1-btn-lg">Hoe werkt het?</a>
              </div>

              <div class="og1m-hero-stats og1m-r og1m-r-d3">
                <div>
                  <span class="og1m-hero-stat-num">3 <span>fasen</span></span>
                  <span class="og1m-hero-stat-lbl">Van scan tot meetbaar effect</span>
                </div>
                <div>
                  <span class="og1m-hero-stat-num">€&nbsp;6.300</span>
                  <span class="og1m-hero-stat-lbl">Pilotprijs excl. btw</span>
                </div>
                <div>
                  <span class="og1m-hero-stat-num">5 <span>plaatsen</span></span>
                  <span class="og1m-hero-stat-lbl">Exclusief voor eerste deelnemers</span>
                </div>
              </div>

            </div>
          </div>
        </section>

        <!-- ══ PIJN ══ -->
        <section class="og1-section og1m-pijn">
          <div class="og1-container">
            <div class="og1-section-header">
              <span class="og1-eyebrow">Waarom nu</span>
              <h2 class="og1-display-md og1m-r" style="color:var(--navy)">Herken je dit?</h2>
            </div>
            <div class="og1m-pijn-grid">
              <div class="og1m-pijn-card og1m-r og1m-r-d1">
                <div class="og1m-pijn-icon">🔁</div>
                <p>Je hebt AI tools geprobeerd, maar het gebruik zakt steeds in. Er is geen structuur, geen eigenaarschap en geen zicht op wat het oplevert.</p>
              </div>
              <div class="og1m-pijn-card og1m-r og1m-r-d2">
                <div class="og1m-pijn-icon">❓</div>
                <p>Je weet niet welk werkproces het meeste oplevert. Er zijn meerdere kandidaten, maar je mist de scan om de juiste keuze te onderbouwen.</p>
              </div>
              <div class="og1m-pijn-card og1m-r og1m-r-d3">
                <div class="og1m-pijn-icon">🤝</div>
                <p>Je wilt AI inzetten en vraagt je af wat dit betekent voor je medewerkers. Hoe ga je om met onzekerheid en ethische vragen? Hoe zorg je dat eigenaarschap en samenwerking behouden blijven?</p>
              </div>
            </div>
            <p class="og1m-pijn-cta og1m-r">AI.mind is ontworpen voor precies deze situatie.</p>
          </div>
        </section>

        <!-- ══ VOOR WIE ══ -->
        <section class="og1-section og1m-voor-wie">
          <div class="og1-container">
            <div class="og1-section-header">
              <span class="og1-eyebrow">Voor wie</span>
              <h2 class="og1-display-md og1m-r" style="color:var(--navy)">Is AI.mind iets voor jou?</h2>
              <p class="og1m-r og1m-r-d1" style="color:var(--text-mid)">
                De pilot richt zich op mkb-organisaties die klaar zijn om AI serieus in te zetten, ook als ze nog niet precies weten hoe.
              </p>
            </div>
            <div class="og1m-voor-wie-grid">
              <div class="og1m-vw-card og1m-r og1m-r-d1">
                <div class="og1m-vw-icon">🏢</div>
                <h3>MKB-organisatie</h3>
                <p>Je bent een Nederlandse mkb-onderneming. Van 5 tot 200 medewerkers. Geen technische voorkennis nodig, wel de wil om te verbeteren.</p>
              </div>
              <div class="og1m-vw-card og1m-r og1m-r-d2">
                <div class="og1m-vw-icon">🔄</div>
                <h3>Eén terugkerend werkproces</h3>
                <p>Je hebt één duidelijk, herhalend werkproces als vertrekpunt. De scan kan meer kansen opleveren, maar we starten altijd gefocust.</p>
              </div>
              <div class="og1m-vw-card og1m-r og1m-r-d3">
                <div class="og1m-vw-icon">👥</div>
                <h3>Team van max. 12 mensen</h3>
                <p>Het deelnemende team bestaat uit maximaal twaalf medewerkers. Je hebt een leidinggevende die eigenaar is en meedoet aan het traject.</p>
              </div>
            </div>
          </div>
        </section>

        <!-- ══ FASEN ══ -->
        <section id="fasen" class="og1-section og1m-fasen">
          <div class="og1-container">
            <div class="og1m-fasen-header">
              <span class="og1-eyebrow" style="color:var(--sand)">Hoe het werkt</span>
              <h2 class="og1-display-md og1m-r">Drie fasen, één resultaat</h2>
              <p class="og1m-r og1m-r-d1">Van de eerste scan tot het eindrapport: alles is op resultaat gericht en meetbaar.</p>
            </div>

            <!-- FASE 1 -->
            <div class="og1m-fase og1m-r">
              <div class="og1m-fase-num-col">
                <div class="og1m-fase-num">01</div>
                <div class="og1m-fase-line"></div>
              </div>
              <div class="og1m-fase-body">
                <span class="og1m-fase-tag">Indicatief week 1–4</span>
                <h3>Scan, nulmeting en advies</h3>
                <p>We brengen processen, knelpunten en AI-kansen in kaart. Tegelijkertijd onderzoeken we hoe het team erin staat: wat heeft iedereen nodig om een verandering te omarmen?</p>
                <div class="og1m-fase-items">
                  <div class="og1m-fase-item"><span class="og1m-fase-check">✓</span>Joeri interviewt leidinggevende en circa drie teamleden</div>
                  <div class="og1m-fase-item"><span class="og1m-fase-check">✓</span>Heel team vult digitale nulmeting in via Denise</div>
                  <div class="og1m-fase-item"><span class="og1m-fase-check">✓</span>Gezamenlijk conceptadvies en teruggave aan het team</div>
                  <div class="og1m-fase-item"><span class="og1m-fase-check">✓</span>Prioriteitenlijst met kansrijkste automatiseringen</div>
                </div>
                <div class="og1m-fase-price">
                  <div>
                    <div class="og1m-fase-price-num">€&nbsp;3.000<sub>excl. btw</sub></div>
                    <div style="font-size:0.8rem;color:rgba(255,255,255,0.35);margin-top:3px;">Scan, nulmeting, advies en presentatie</div>
                  </div>
                </div>
              </div>
            </div>

            <!-- Spacer line -->
            <div class="og1m-fasen-spacer og1m-r og1m-r-d1">
              <div class="og1m-fasen-spacer-line"></div>
            </div>

            <!-- BESLISMOMENT -->
            <div class="og1m-besluit og1m-r og1m-r-d1">
              <div class="og1m-besluit-col">
                <div class="og1m-besluit-icon">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" width="16" height="16" style="color:var(--indigo-light)"><polyline points="9 11 12 14 22 4"/><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/></svg>
                </div>
              </div>
              <div class="og1m-besluit-body">
                <p><strong>Beslismoment:</strong> na de scan kies je één toepassing. Bestaande tool of, na akkoord op een aparte offerte, maatwerk. Daarna start fase 2 en 3.</p>
              </div>
            </div>

            <!-- Spacer line -->
            <div class="og1m-fasen-spacer og1m-r og1m-r-d2">
              <div class="og1m-fasen-spacer-line"></div>
            </div>

            <!-- FASE 2 -->
            <div class="og1m-fase og1m-r og1m-r-d2">
              <div class="og1m-fase-num-col">
                <div class="og1m-fase-num">02</div>
                <div class="og1m-fase-line"></div>
              </div>
              <div class="og1m-fase-body">
                <span class="og1m-fase-tag">Vanaf de uitrol · planning op maat</span>
                <h3>Technische uitvoering en adoptie</h3>
                <p>Joeri bouwt en implementeert de gekozen oplossing. Tegelijkertijd begeleidt Denise twee teamsessies zodat het team de verandering echt omarmt en ermee aan de slag gaat.</p>
                <div class="og1m-fase-items">
                  <div class="og1m-fase-item"><span class="og1m-fase-check">✓</span>Joeri bouwt, test en implementeert na akkoord op de bouwofferte</div>
                  <div class="og1m-fase-item"><span class="og1m-fase-check">✓</span>Teamsessie 1: welbevinden, vertrouwen en veranderbereidheid</div>
                  <div class="og1m-fase-item"><span class="og1m-fase-check">✓</span>Teamsessie 2: oefenen, afspraken, eigenaarschap en gebruik</div>
                  <div class="og1m-fase-item"><span class="og1m-fase-check">✓</span>Technische ondersteuning gedurende de praktijkfase</div>
                </div>
                <div class="og1m-fase-price">
                  <div>
                    <div class="og1m-fase-price-num">€&nbsp;2.800<sub>excl. btw</sub></div>
                    <div style="font-size:0.8rem;color:rgba(255,255,255,0.35);margin-top:3px;">Adoptie (2 sessies) + deelname evaluatie · bouw apart geoffreerd</div>
                  </div>
                </div>
              </div>
            </div>

            <!-- Spacer line -->
            <div class="og1m-fasen-spacer og1m-r og1m-r-d3">
              <div class="og1m-fasen-spacer-line"></div>
            </div>

            <!-- FASE 3 -->
            <div class="og1m-fase og1m-r og1m-r-d3">
              <div class="og1m-fase-num-col">
                <div class="og1m-fase-num">03</div>
              </div>
              <div class="og1m-fase-body">
                <span class="og1m-fase-tag">Na 6–8 weken praktijkgebruik</span>
                <h3>Effectmeting en vervolgadvies</h3>
                <p>Na 6 tot 8 weken gebruik meten we opnieuw. Wat is er veranderd in tijdsbesteding, kwaliteit, werkbeleving en adoptie? Je krijgt een eerlijk eindrapport met concrete vervolgstappen.</p>
                <div class="og1m-fase-items">
                  <div class="og1m-fase-item"><span class="og1m-fase-check">✓</span>Digitale eindscan onder medewerkers (zelfde vragen als nulmeting)</div>
                  <div class="og1m-fase-item"><span class="og1m-fase-check">✓</span>Technische effectmeting door Joeri op dezelfde procesdefinities</div>
                  <div class="og1m-fase-item"><span class="og1m-fase-check">✓</span>Gezamenlijke teamevaluatie van 90 minuten</div>
                  <div class="og1m-fase-item"><span class="og1m-fase-check">✓</span>Compact eindrapport met opbrengsten, beperkingen en vervolgadvies</div>
                </div>
                <div class="og1m-fase-price">
                  <div>
                    <div class="og1m-fase-price-num">€&nbsp;500<sub>excl. btw</sub></div>
                    <div style="font-size:0.8rem;color:rgba(255,255,255,0.35);margin-top:3px;">Eindmeting, analyse, gezamenlijk rapport en schriftelijk vervolgadvies</div>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </section>

        <!-- ══ OPBRENGST ══ -->
        <section class="og1-section og1m-opbrengst">
          <div class="og1-container">
            <div class="og1-section-header">
              <span class="og1-eyebrow" style="color:var(--sand)">Wat levert het op</span>
              <h2 class="og1-display-md og1m-r" style="color:var(--white)">Na afloop weet je het zeker</h2>
              <p class="og1m-r og1m-r-d1" style="color:rgba(255,255,255,0.6)">Geen buikgevoel, geen aannames. AI.mind sluit af met meetbare uitkomsten op drie vlakken.</p>
            </div>
            <div class="og1m-opbrengst-grid">
              <div class="og1m-opbrengst-card og1m-r og1m-r-d1">
                <span class="og1m-opbrengst-num">01</span>
                <h3>Inzicht</h3>
                <p>Je weet welk werkproces hoeveel tijd bespaart en wat de beperkingen zijn. Onderbouwd met data uit de nulmeting en effectmeting, niet met gevoel.</p>
              </div>
              <div class="og1m-opbrengst-card og1m-r og1m-r-d2">
                <span class="og1m-opbrengst-num">02</span>
                <h3>Adoptie</h3>
                <p>Je team werkt er écht mee, ook na het traject. Niet omdat het moet, maar omdat ze begrijpen wat het hen persoonlijk oplevert.</p>
              </div>
              <div class="og1m-opbrengst-card og1m-r og1m-r-d3">
                <span class="og1m-opbrengst-num">03</span>
                <h3>Fundament</h3>
                <p>Je ontvangt een eerlijk eindrapport met opbrengsten, beperkingen en vervolgadvies. De concrete basis voor je volgende AI-stap.</p>
              </div>
            </div>
          </div>
        </section>

        <!-- ══ PRIJS ══ -->
        <section class="og1-section og1m-prijs">
          <div class="og1-container">
            <div class="og1-section-header">
              <span class="og1-eyebrow">Investering</span>
              <h2 class="og1-display-md og1m-r" style="color:var(--navy)">Transparant en all-in geprijsd</h2>
              <p class="og1m-r og1m-r-d1" style="color:var(--text-mid)">
                De pilotprijs is bewust lager dan de reguliere prijs. Na de pilot herijken we samen de prijs voor de volgende deelnemers.
              </p>
            </div>
            <div class="og1m-prijs-inner">

              <div class="og1m-prijs-card og1m-r">
                <span class="og1m-prijs-pilot-label">Eerste pilot · alle drie fasen</span>
                <div class="og1m-prijs-amount">€&nbsp;6.300</div>
                <p class="og1m-prijs-excl">excl. btw</p>
                <div class="og1m-prijs-includes">
                  <div class="og1m-incl-item"><span class="og1m-incl-check">✓</span>Scan, nulmeting en procesanalyse</div>
                  <div class="og1m-incl-item"><span class="og1m-incl-check">✓</span>Twee adoptiesessies van elk 90 minuten</div>
                  <div class="og1m-incl-item"><span class="og1m-incl-check">✓</span>Effectmeting na 6–8 weken praktijkgebruik</div>
                  <div class="og1m-incl-item"><span class="og1m-incl-check">✓</span>Gezamenlijke teamevaluatie van 90 minuten</div>
                  <div class="og1m-incl-item"><span class="og1m-incl-check">✓</span>Compact eindrapport met opbrengsten en beperkingen</div>
                  <div class="og1m-incl-item"><span class="og1m-incl-check">✓</span>Schriftelijk vervolgadvies</div>
                </div>
                <hr class="og1m-prijs-sep">
                <div class="og1m-prijs-apart">
                  <strong>Niet inbegrepen</strong>
                  <p>Bouw, technische implementatie en technisch herstel worden apart geoffreerd op basis van de gekozen toepassing en complexiteit.</p>
                </div>
              </div>

              <div class="og1m-prijs-breakdown og1m-r og1m-r-d1">
                <h3>Hoe is de prijs opgebouwd?</h3>
                <p>Alle drie fasen zitten in de pilotprijs. Bouwen en implementeren wordt apart begroot, zodat je precies weet wat je betaalt en waarvoor.</p>
                <div class="og1m-prijs-row">
                  <span class="og1m-prijs-row-label">Fase 1: Scan, nulmeting en advies</span>
                  <span class="og1m-prijs-row-price">€ 3.000</span>
                </div>
                <div class="og1m-prijs-row">
                  <span class="og1m-prijs-row-label">Fase 2 &amp; 3: Adoptie en evaluatie</span>
                  <span class="og1m-prijs-row-price">€ 2.800</span>
                </div>
                <div class="og1m-prijs-row">
                  <span class="og1m-prijs-row-label">Eindmeting, analyse en rapportage</span>
                  <span class="og1m-prijs-row-price">€ 500</span>
                </div>
                <div class="og1m-prijs-total">
                  <span class="og1m-prijs-total-label">Totaal pilotprijs excl. btw</span>
                  <span class="og1m-prijs-total-price">€ 6.300</span>
                </div>
                <div class="og1m-prijs-spots-note">
                  <div class="og1m-prijs-spots-dot"></div>
                  <p>Pilotprijs geldt voor maximaal 5 bedrijven. Daarna herijken we samen de reguliere prijs.</p>
                </div>
              </div>

            </div>
          </div>
        </section>

        <!-- ══ PARTNERS ══ -->
        <section class="og1-section og1m-partners">
          <div class="og1-container">
            <div class="og1m-partners-header">
              <span class="og1-eyebrow" style="color:var(--sand)">De samenwerking</span>
              <h2 class="og1-display-md og1m-r">Twee experts, één traject</h2>
              <p class="og1m-r og1m-r-d1">Denise brengt de menselijke en organisatorische kant, Joeri de technologie. Samen bewaken ze de samenhang van het traject.</p>
            </div>
            <div class="og1m-partners-grid">

              <div class="og1m-partner-card og1m-r">
                <img class="og1m-partner-photo" src="https://cdn.jsdelivr.net/gh/joerisijstermans/ontwikkel-guru@55b64d022983ec4509354a16a973dd9c3bbda1ee/Denise%20in%20zacht%20monochroom%20studioportret-2.png" alt="Denise Meuleman">
                <div class="og1m-partner-co">
                  <div class="og1m-partner-co-dot" style="background:#4ade80"></div>
                  Mind Your Step
                </div>
                <div class="og1m-partner-name">Denise Meuleman</div>
                <div class="og1m-partner-role">Mens, organisatie &amp; verandering</div>
                <p class="og1m-partner-desc">
                  Denise begeleidt organisaties bij complexe veranderprocessen. Ze onderzoekt hoe AI-inzet de rollen, samenwerking, autonomie en het welzijn van medewerkers raakt.
                  In AI.mind heeft ze de menselijke en organisatorische regie: van teamscan tot eigenaarschap en ethische vragen.
                </p>
                <div class="og1m-partner-tags">
                  <span class="og1m-partner-tag">Teamscan</span>
                  <span class="og1m-partner-tag">Eigenaarschap</span>
                  <span class="og1m-partner-tag">Verandertrajecten</span>
                  <span class="og1m-partner-tag">Werkbeleving</span>
                </div>
                <a href="https://www.your-step.nl" class="og1m-partner-link" target="_blank" rel="noopener">
                  your-step.nl
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>
                </a>
              </div>

              <div class="og1m-partner-card og1m-r og1m-r-d1">
                <img class="og1m-partner-photo" src="https://cdn.jsdelivr.net/gh/joerisijstermans/ontwikkel-guru@55b64d022983ec4509354a16a973dd9c3bbda1ee/Joeri%20in%20grijs%20studioportret-1.png" alt="Joeri Sijstermans">
                <div class="og1m-partner-co">
                  <div class="og1m-partner-co-dot" style="background:#4ade80"></div>
                  Ontwikkel Guru
                </div>
                <div class="og1m-partner-name">Joeri Sijstermans</div>
                <div class="og1m-partner-role">AI-implementatie &amp; techniek</div>
                <p class="og1m-partner-desc">
                  Joeri helpt Nederlandse mkb-bedrijven AI concreet in te zetten. Van workshops en strategie tot automatisering en AI-video.
                  In AI.mind heeft hij de technische regie: interviews, procesanalyse, bouw en implementatie.
                </p>
                <div class="og1m-partner-tags">
                  <span class="og1m-partner-tag">AI-implementatie</span>
                  <span class="og1m-partner-tag">Automatisering</span>
                  <span class="og1m-partner-tag">Procesanalyse</span>
                  <span class="og1m-partner-tag">AI-strategie</span>
                </div>
                <a href="https://www.ontwikkel.guru" class="og1m-partner-link" target="_blank" rel="noopener">
                  ontwikkel.guru
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>
                </a>
              </div>

            </div>
          </div>
        </section>

        <!-- ══ AANMELDEN ══ -->
        <section class="og1-section og1m-aanmelden">
          <div class="og1m-aanmelden-orb-1"></div>
          <div class="og1m-aanmelden-orb-2"></div>
          <div class="og1-container">
            <div class="og1m-aanmelden-inner">
              <div class="og1m-aanmelden-badge og1m-r">
                5 pilotplaatsen &nbsp;·&nbsp; Exclusief voor het MKB
              </div>
              <h2 class="og1-display-md og1m-r og1m-r-d1">Klaar om te beginnen?</h2>
              <p class="og1m-r og1m-r-d1">
                Plan alvast een gratis kennismaking met Denise en Joeri. We bespreken je situatie, het betrokken team en of AI.mind bij jullie past. Geen voorbereiding nodig, geen verplichtingen. Aanmelden start officieel op 1 januari 2027.
              </p>
              <div class="og1m-open-info og1m-r og1m-r-d2">
                <div class="og1m-open-info-col">
                  <span class="og1m-open-info-label">Aanmelden start</span>
                  <span class="og1m-open-info-val">1 januari 2027</span>
                </div>
                <div class="og1m-open-info-sep"></div>
                <div class="og1m-open-info-col">
                  <span class="og1m-open-info-spots-num">5</span>
                  <span class="og1m-open-info-label">pilotplaatsen</span>
                </div>
                <div class="og1m-open-info-sep"></div>
                <div class="og1m-open-info-col">
                  <span class="og1m-open-info-val">€&nbsp;6.300</span>
                  <span class="og1m-open-info-label">pilotprijs excl. btw</span>
                </div>
              </div>
              <div class="og1m-aanmelden-actions og1m-r og1m-r-d3">
                <a href="https://www.ontwikkel.guru/contact" class="og1-btn og1-btn-primary og1-btn-lg">
                  Plan een gratis kennismaking
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
                </a>
                <a href="https://www.ontwikkel.guru/contact" class="og1-btn og1-btn-outline og1-btn-lg">Schrijf je in voor de wachtlijst</a>
              </div>
              <p class="og1m-aanmelden-note og1m-r og1m-r-d3">Gratis kennismaking · Geen verplichtingen · Pilot exclusief voor eerste 5 bedrijven</p>
            </div>
          </div>
        </section>


      `;

      this._setup();
    }

    _setup() {
      const io = new IntersectionObserver(entries => {
        entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible'); });
      }, { threshold: 0.1 });
      this.querySelectorAll('.og1m-r').forEach(el => io.observe(el));
    }
  }

  if (!customElements.get('og1-aimind')) {
    customElements.define('og1-aimind', Og1AImind);
  }
})();
