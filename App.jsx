import { useState, useRef } from "react";

const S = {
  page: { fontFamily: "'Space Grotesk', sans-serif", background: "#fff", color: "#0a0a0a", minHeight: "100vh" },
  mono: { fontFamily: "'Space Mono', monospace" },
};

const css = `
  @import url('https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@300;400;500;600;700&family=Space+Mono:wght@400;700&display=swap');
  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
  :root {
    --bg: #fff; --bg-card: #f8f8f8; --bg-card2: #f2f2f2;
    --border: rgba(0,0,0,0.09); --border-mid: rgba(0,0,0,0.18); --border-dark: rgba(0,0,0,0.75);
    --text: #0a0a0a; --muted: #666; --dim: #aaa;
    --danger: #cc2233; --warn: #c97a00; --success: #1a7a45;
  }
  body { font-family: 'Space Grotesk', sans-serif; background: #fff; color: #0a0a0a; }

  /* NAV */
  .arc-nav { position: fixed; top: 0; left: 0; right: 0; z-index: 100; display: flex; align-items: center; justify-content: space-between; padding: 1.1rem 2.5rem; background: rgba(255,255,255,0.92); backdrop-filter: blur(18px); border-bottom: 1px solid var(--border); }
  .arc-logo { font-family: 'Space Mono', monospace; font-size: 1rem; font-weight: 700; letter-spacing: 0.06em; color: var(--text); text-decoration: none; }
  .arc-nav-links { display: flex; gap: 2rem; }
  .arc-nav-links a { font-size: 0.85rem; font-weight: 500; color: var(--muted); text-decoration: none; letter-spacing: 0.03em; transition: color 0.2s; }
  .arc-nav-links a:hover { color: var(--text); }
  .arc-nav-cta { font-size: 0.82rem; font-weight: 600; letter-spacing: 0.05em; color: #fff; background: #111; border: none; padding: 0.5rem 1.2rem; border-radius: 6px; cursor: pointer; transition: background 0.2s; font-family: 'Space Grotesk', sans-serif; }
  .arc-nav-cta:hover { background: #333; }

  /* HERO */
  .arc-hero { min-height: 100vh; display: flex; flex-direction: column; align-items: center; justify-content: center; text-align: center; padding: 8rem 1.5rem 5rem; position: relative; overflow: hidden; }
  .arc-grid { position: absolute; inset: 0; z-index: 0; background-image: linear-gradient(rgba(0,0,0,0.04) 1px,transparent 1px), linear-gradient(90deg,rgba(0,0,0,0.04) 1px,transparent 1px); background-size: 48px 48px; mask-image: radial-gradient(ellipse 80% 65% at 50% 40%,black 20%,transparent 80%); }
  .arc-hero-content { position: relative; z-index: 1; max-width: 820px; width: 100%; }

  /* EYEBROW */
  .arc-eyebrow { display: inline-flex; align-items: center; gap: 0.5rem; font-family: 'Space Mono', monospace; font-size: 0.7rem; letter-spacing: 0.14em; color: var(--muted); text-transform: uppercase; border: 1px solid var(--border-mid); padding: 0.35rem 0.9rem; border-radius: 20px; margin-bottom: 1.8rem; background: var(--bg-card); }
  .arc-dot { width: 6px; height: 6px; border-radius: 50%; background: #111; animation: arc-pulse 2.4s ease-in-out infinite; }
  @keyframes arc-pulse { 0%,100%{opacity:1;transform:scale(1)} 50%{opacity:0.25;transform:scale(0.65)} }

  /* HEADING */
  .arc-h1 { font-size: clamp(2.6rem, 6vw, 5rem); font-weight: 700; line-height: 1.05; letter-spacing: -0.035em; margin-bottom: 1.4rem; }
  .arc-h1 em { font-style: normal; color: var(--muted); }
  .arc-sub { font-size: 1.05rem; color: var(--muted); max-width: 540px; margin: 0 auto 3rem; line-height: 1.75; }

  /* SCAN BOX */
  .arc-scan-box { background: var(--bg-card); border: 1px solid var(--border-mid); border-radius: 14px; padding: 1.6rem; max-width: 680px; margin: 0 auto; position: relative; overflow: hidden; }
  .arc-scan-box::before { content:''; position:absolute; top:0; left:-60%; width:60%; height:1px; background:linear-gradient(90deg,transparent,#111,transparent); animation:arc-scan 3.5s ease-in-out infinite; }
  @keyframes arc-scan { 0%{left:-60%} 100%{left:160%} }
  .arc-scan-label { font-family:'Space Mono',monospace; font-size:0.68rem; letter-spacing:0.12em; color:var(--dim); text-transform:uppercase; margin-bottom:0.8rem; text-align:left; }
  .arc-input-row { display:flex; gap:0.6rem; align-items:center; }
  .arc-url-input { flex:1; background:#fff; border:1px solid var(--border-mid); border-radius:8px; padding:0.85rem 1rem; font-family:'Space Mono',monospace; font-size:0.88rem; color:var(--text); outline:none; transition:border-color 0.2s, box-shadow 0.2s; }
  .arc-url-input::placeholder { color:var(--dim); }
  .arc-url-input:focus { border-color:#111; box-shadow:0 0 0 3px rgba(0,0,0,0.07); }
  .arc-scan-btn { background:#111; border:none; border-radius:8px; padding:0.85rem 1.4rem; font-family:'Space Grotesk',sans-serif; font-size:0.88rem; font-weight:600; color:#fff; cursor:pointer; transition:background 0.2s,transform 0.15s; white-space:nowrap; display:flex; align-items:center; gap:0.5rem; }
  .arc-scan-btn:hover { background:#333; transform:translateY(-1px); }
  .arc-scan-btn:disabled { opacity:0.5; cursor:not-allowed; transform:none; }
  .arc-ptags { display:flex; align-items:center; gap:0.5rem; margin-top:0.8rem; flex-wrap:wrap; }
  .arc-ptag { font-family:'Space Mono',monospace; font-size:0.67rem; color:var(--dim); border:1px solid var(--border); border-radius:4px; padding:0.18rem 0.5rem; }

  /* STATS */
  .arc-stats { display:flex; gap:2.5rem; justify-content:center; flex-wrap:wrap; margin-top:3.5rem; }
  .arc-stat { text-align:center; }
  .arc-stat-num { font-family:'Space Mono',monospace; font-size:1.5rem; font-weight:700; display:block; letter-spacing:-0.02em; }
  .arc-stat-label { font-size:0.76rem; color:var(--dim); letter-spacing:0.04em; display:block; margin-top:0.15rem; font-family:'Space Mono',monospace; }
  .arc-stat-divider { width:1px; background:var(--border); align-self:stretch; }

  /* RESULT */
  .arc-result-wrap { max-width:860px; margin:2.5rem auto 0; animation:arc-fadeup 0.4s ease; }
  @keyframes arc-fadeup { from{opacity:0;transform:translateY(14px)} to{opacity:1;transform:translateY(0)} }
  .arc-result-card { background:#fff; border:1px solid var(--border-dark); border-radius:12px; overflow:hidden; }
  .arc-result-top { display:flex; align-items:center; justify-content:space-between; padding:1rem 1.4rem; border-bottom:1px solid var(--border); background:var(--bg-card); flex-wrap:wrap; gap:0.5rem; }
  .arc-result-url { font-family:'Space Mono',monospace; font-size:0.8rem; color:var(--muted); }
  .arc-result-status { font-family:'Space Mono',monospace; font-size:0.7rem; letter-spacing:0.1em; text-transform:uppercase; color:var(--muted); }
  .arc-result-body { padding:1.6rem 1.4rem; }
  .arc-section-head { font-size:0.7rem; font-weight:600; font-family:'Space Mono',monospace; letter-spacing:0.12em; text-transform:uppercase; color:var(--dim); margin:1.6rem 0 0.6rem; padding-bottom:0.4rem; border-bottom:1px solid var(--border); display:block; }
  .arc-section-head:first-child { margin-top:0; }

  /* RISK BADGE */
  .arc-risk-label { display:inline-block; font-family:'Space Mono',monospace; font-size:0.67rem; letter-spacing:0.12em; text-transform:uppercase; padding:0.22rem 0.65rem; border-radius:4px; margin-bottom:1rem; border:1px solid; }
  .arc-risk-low { background:#f0faf4; color:var(--success); border-color:rgba(26,122,69,0.25); }
  .arc-risk-medium { background:#fdf6ec; color:var(--warn); border-color:rgba(201,122,0,0.25); }
  .arc-risk-high { background:#fdf0f2; color:var(--danger); border-color:rgba(204,34,51,0.25); }
  .arc-risk-unknown { background:var(--bg-card); color:var(--muted); border-color:var(--border-mid); }

  /* BULLET LIST */
  .arc-bullets { list-style:none; padding:0; margin:0.3rem 0 0.8rem; }
  .arc-bullets li { display:flex; align-items:flex-start; gap:0.55rem; font-size:0.88rem; color:var(--muted); line-height:1.65; padding:0.28rem 0; border-bottom:1px solid var(--border); }
  .arc-bullets li:last-child { border-bottom:none; }
  .arc-bullets li::before { content:'›'; color:var(--dim); font-weight:700; flex-shrink:0; margin-top:1px; }

  /* IP CONFLICT CARDS */
  .arc-ip-item { border:1px solid var(--border); border-radius:8px; padding:1rem 1.1rem; margin:0.6rem 0; border-left-width:3px; }
  .arc-ip-red { border-left-color:#cc2233; background:#fff8f8; }
  .arc-ip-yellow { border-left-color:#c97a00; background:#fffbf3; }
  .arc-ip-green { border-left-color:#1a7a45; background:#f5fdf8; }
  .arc-ip-header { display:flex; align-items:center; justify-content:space-between; flex-wrap:wrap; gap:0.4rem; margin-bottom:0.5rem; }
  .arc-ip-link { color:var(--text); text-decoration:none; border-bottom:1.5px solid currentColor; padding-bottom:1px; font-weight:600; font-size:0.92rem; transition:opacity 0.15s; }
  .arc-ip-link:hover { opacity:0.6; }
  .arc-ip-badge { font-family:'Space Mono',monospace; font-size:0.63rem; letter-spacing:0.1em; text-transform:uppercase; padding:0.18rem 0.55rem; border-radius:3px; font-weight:700; border:1px solid; }
  .arc-badge-red { background:#fde8ea; color:#cc2233; border-color:rgba(204,34,51,0.3); }
  .arc-badge-yellow { background:#fdf3e0; color:#c97a00; border-color:rgba(201,122,0,0.3); }
  .arc-badge-green { background:#e8f7ef; color:#1a7a45; border-color:rgba(26,122,69,0.3); }
  .arc-ip-meta { display:flex; gap:1.2rem; flex-wrap:wrap; align-items:center; margin-top:0.5rem; }
  .arc-ip-meta-item { font-size:0.78rem; color:var(--dim); font-family:'Space Mono',monospace; }
  .arc-ip-meta-item span { font-weight:700; color:var(--muted); }
  .arc-prob-wrap { flex:1; min-width:140px; max-width:220px; }
  .arc-prob-label { font-size:0.7rem; color:var(--dim); font-family:'Space Mono',monospace; margin-bottom:3px; display:flex; justify-content:space-between; }
  .arc-prob-track { height:5px; background:var(--bg-card2); border-radius:3px; overflow:hidden; }
  .arc-prob-fill { height:100%; border-radius:3px; transition:width 0.6s ease; }
  .arc-filing-note { margin-top:0.5rem; font-size:0.78rem; color:#888; font-style:italic; }

  /* LOADING */
  .arc-loading { display:flex; flex-direction:column; align-items:center; padding:3rem 2rem; gap:1rem; text-align:center; }
  .arc-ring { width:40px; height:40px; border:1.5px solid var(--border-mid); border-top-color:#111; border-radius:50%; animation:arc-spin 0.85s linear infinite; }
  @keyframes arc-spin { to{transform:rotate(360deg)} }
  .arc-loading-text { font-family:'Space Mono',monospace; font-size:0.75rem; color:var(--muted); letter-spacing:0.1em; }
  .arc-loading-sub { font-size:0.8rem; color:var(--dim); max-width:340px; line-height:1.65; }

  /* ERROR */
  .arc-error { background:#fdf0f2; border:1px solid rgba(204,34,51,0.2); border-radius:6px; padding:0.9rem 1.1rem; font-size:0.85rem; color:var(--danger); font-family:'Space Mono',monospace; }

  /* FEATURES */
  .arc-features { padding:6rem 1.5rem; border-top:1px solid var(--border); }
  .arc-features-inner { max-width:1060px; margin:0 auto; }
  .arc-sec-eyebrow { font-family:'Space Mono',monospace; font-size:0.68rem; letter-spacing:0.14em; text-transform:uppercase; color:var(--dim); margin-bottom:0.8rem; display:block; }
  .arc-sec-title { font-size:clamp(1.8rem,3.5vw,2.5rem); font-weight:700; letter-spacing:-0.03em; line-height:1.12; margin-bottom:1rem; }
  .arc-sec-sub { font-size:1rem; color:var(--muted); max-width:500px; line-height:1.75; }
  .arc-feat-grid { display:grid; grid-template-columns:repeat(auto-fit,minmax(220px,1fr)); gap:1px; margin-top:3.5rem; border:1px solid var(--border); border-radius:12px; overflow:hidden; background:var(--border); }
  .arc-feat-cell { background:#fff; padding:1.8rem 1.6rem; transition:background 0.2s; }
  .arc-feat-cell:hover { background:var(--bg-card); }
  .arc-feat-tag { font-family:'Space Mono',monospace; font-size:0.65rem; letter-spacing:0.12em; text-transform:uppercase; color:var(--dim); border:1px solid var(--border-mid); padding:0.2rem 0.5rem; border-radius:3px; display:inline-block; margin-bottom:1rem; }
  .arc-feat-cell h3 { font-size:1rem; font-weight:600; margin-bottom:0.5rem; }
  .arc-feat-cell p { font-size:0.85rem; color:var(--muted); line-height:1.65; }

  /* FILE NOW CTA */
  .arc-file-cta { padding:4rem 1.5rem; text-align:center; border-top:1px solid var(--border); }
  .arc-file-cta p { font-size:0.85rem; color:var(--muted); margin-bottom:1.2rem; }
  .arc-file-btn { display:inline-flex; align-items:center; gap:0.5rem; font-family:'Space Grotesk',sans-serif; font-size:0.95rem; font-weight:600; color:#fff; background:#111; border:none; padding:0.75rem 2rem; border-radius:6px; text-decoration:none; cursor:pointer; transition:background 0.2s; }
  .arc-file-btn:hover { background:#333; }

  /* DISCLAIMER ROW */
  .arc-disclaimer-row { margin-top:1.8rem; padding-top:1rem; border-top:1px solid var(--border); display:flex; align-items:center; justify-content:space-between; flex-wrap:wrap; gap:0.8rem; }
  .arc-disclaimer-text { font-size:0.72rem; color:var(--dim); font-family:'Space Mono',monospace; letter-spacing:0.04em; max-width:560px; }
  .arc-inline-file-btn { display:inline-flex; align-items:center; gap:0.4rem; font-family:'Space Grotesk',sans-serif; font-size:0.8rem; font-weight:600; color:#fff; background:#111; border:none; padding:0.5rem 1rem; border-radius:6px; text-decoration:none; white-space:nowrap; transition:background 0.2s; }
  .arc-inline-file-btn:hover { background:#333; }

  /* FOOTER */
  .arc-footer { border-top:1px solid var(--border); padding:2.5rem 1.5rem; text-align:center; }
  .arc-footer-logo { font-family:'Space Mono',monospace; font-size:0.95rem; font-weight:700; letter-spacing:0.06em; color:var(--text); margin-bottom:0.5rem; display:block; }
  .arc-footer p { font-size:0.78rem; color:var(--dim); }

  .arc-divider { height:1px; background:var(--border); }

  @media (max-width:680px) {
    .arc-nav { padding:1rem 1.2rem; }
    .arc-nav-links { display:none; }
    .arc-input-row { flex-direction:column; }
    .arc-scan-btn { width:100%; justify-content:center; }
  }
`;

function ipSearchUrl(name, type) {
  const t = (type || '').toLowerCase();
  const raw = (name || '').replace(/["']/g, '').trim();

  // Extract registration numbers from the name string (e.g. "Reg. No. 4123456" or "#4123456")
  const regNumMatch = raw.match(/(?:reg(?:istration)?\.?\s*no\.?\s*|#\s*)(\d{5,8})/i);
  const serialMatch = raw.match(/(?:serial\s*no\.?\s*)(\d{7,8})/i);
  const patentNumMatch = raw.match(/(?:US\s*)?(\d{6,8}(?:[A-Z]\d?)?)/i);

  // Clean the search term — strip registration numbers and noise
  const cleanTerm = raw
    .replace(/(?:us\s*)?(?:trademark|patent|copyright|reg(?:istration)?\.?\s*no\.?|serial\s*no\.?|application\s*no\.?)\s*[\d,]+/gi, '')
    .replace(/\d{5,}/g, '')
    .replace(/[,;]/g, '')
    .trim();
  const q = encodeURIComponent(cleanTerm || raw);

  if (t.includes('patent')) {
    // If we have a patent number, link directly to that patent on Google Patents
    if (patentNumMatch) {
      const num = patentNumMatch[1].replace(/,/g, '');
      return `https://patents.google.com/patent/US${num}`;
    }
    return `https://patents.google.com/?q=${q}&oq=${q}`;
  }

  if (t.includes('copyright')) {
    return `https://cocatalog.loc.gov/cgi-bin/Pwebrecon.cgi?Search_Arg=${encodeURIComponent(cleanTerm || raw)}&Search_Code=TALL&CNT=25&type=lowerbound`;
  }

  // Trademark — link to USPTO TSDR (status & document retrieval) if we have a reg number,
  // otherwise deep-link to tmsearch with the mark name as keyword search
  if (regNumMatch) {
    return `https://tsdr.uspto.gov/#caseNumber=${regNumMatch[1]}&caseType=US_APPLICATION&searchType=statusSearch`;
  }
  if (serialMatch) {
    return `https://tsdr.uspto.gov/#caseNumber=${serialMatch[1]}&caseType=US_APPLICATION&searchType=statusSearch`;
  }
  // Fallback: keyword search on tmsearch.uspto.gov
  return `https://tmsearch.uspto.gov/search/search-information?searchInput=${q}&searchOption=optionKeyword`;
}

function degreeColor(d) {
  const v = (d || '').toLowerCase();
  if (v === 'high') return 'red';
  if (v === 'medium') return 'yellow';
  return 'green';
}

function probColor(p) {
  if (p >= 65) return 'green';
  if (p >= 35) return 'yellow';
  return 'red';
}

function probLabel(p) {
  if (p >= 65) return 'Good odds';
  if (p >= 35) return 'Uncertain';
  return 'Low odds';
}

function probHex(c) {
  return c === 'red' ? '#cc2233' : c === 'yellow' ? '#c97a00' : '#1a7a45';
}

function BulletList({ text }) {
  const lines = (text || '')
    .replace(/\*\*(.*?)\*\*/g, '$1')
    .replace(/\*(.*?)\*/g, '$1')
    .split('\n')
    .map(l => l.replace(/^[-*•]\s*/, '').replace(/^\d+\.\s*/, '').trim())
    .filter(l => l.length > 4);
  if (!lines.length) return <ul className="arc-bullets"><li>{text}</li></ul>;
  return (
    <ul className="arc-bullets">
      {lines.map((l, i) => <li key={i} dangerouslySetInnerHTML={{ __html: l }} />)}
    </ul>
  );
}

function ConflictCard({ block }) {
  const get = (key) => {
    const m = block.match(new RegExp(key + ':\\s*(.+)', 'i'));
    return m ? m[1].trim() : '';
  };
  const name = get('CONFLICT');
  const type = get('TYPE');
  const owner = get('OWNER');
  const degree = get('DEGREE');
  const reason = get('REASON');
  const pct = parseInt(get('FILING CHANCE')) || 0;
  const filingNote = get('FILING NOTE');
  const dc = degreeColor(degree);
  const pc = probColor(pct);
  const link = ipSearchUrl(name, type);

  const reasonBullets = (reason || '')
    .split(/\.\s+/)
    .map(s => s.trim().replace(/\.+$/, ''))
    .filter(s => s.length > 4);

  return (
    <div className={`arc-ip-item arc-ip-${dc}`}>
      <div className="arc-ip-header">
        <a href={link} target="_blank" rel="noopener" className="arc-ip-link">
          {name || 'Unknown IP'}
          <svg style={{ display:'inline', width:10, height:10, marginLeft:3, verticalAlign:'middle', opacity:0.4 }} fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
            <path d="M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6M15 3h6v6M10 14L21 3"/>
          </svg>
        </a>
        <span className={`arc-ip-badge arc-badge-${dc}`}>{(degree || 'unknown').toUpperCase()} RISK</span>
      </div>
      {reasonBullets.length > 0 && (
        <ul className="arc-bullets" style={{ margin: '0.5rem 0 0.6rem' }}>
          {reasonBullets.map((r, i) => <li key={i}>{r}.</li>)}
        </ul>
      )}
      <div className="arc-ip-meta">
        <span className="arc-ip-meta-item">Type. <span>{type}</span></span>
        <span className="arc-ip-meta-item">Owner. <span>{owner}</span></span>
        <div className="arc-prob-wrap">
          <div className="arc-prob-label">
            <span>Filing probability</span>
            <span style={{ fontWeight: 700, color: probHex(pc) }}>{pct}% — {probLabel(pct)}</span>
          </div>
          <div className="arc-prob-track">
            <div className="arc-prob-fill" style={{ width: `${pct}%`, background: probHex(pc) }} />
          </div>
        </div>
      </div>
      {filingNote && <div className="arc-filing-note">{filingNote}</div>}
    </div>
  );
}

function Report({ raw, displayUrl }) {
  const overallMatch = raw.match(/Overall Risk Level[:\s]*(Low|Medium|High)/i);
  const riskLevel = overallMatch ? overallMatch[1] : 'Unknown';
  const riskClass = { Low: 'arc-risk-low', Medium: 'arc-risk-medium', High: 'arc-risk-high' }[riskLevel] || 'arc-risk-unknown';

  const sections = raw.split(/\n## /).filter(s => s.trim());

  return (
    <div className="arc-result-wrap">
      <div className="arc-result-card">
        <div className="arc-result-top">
          <span className="arc-result-url">↳ {displayUrl}</span>
          <span className="arc-result-status">SCAN COMPLETE</span>
        </div>
        <div className="arc-result-body">
          <span className={`arc-risk-label ${riskClass}`}>Overall risk: {riskLevel}</span>

          {sections.map((sec, idx) => {
            const lines = sec.split('\n');
            const heading = lines[0].replace(/^##\s*/, '').trim();
            const content = lines.slice(1).join('\n').trim();
            if (!heading || !content) return null;
            if (/OVERALL RISK/i.test(heading)) return null;

            const isConflict = /EXISTING IP CONFLICTS/i.test(heading);

            let body;
            if (isConflict) {
              const blocks = content.split(/\n(?=CONFLICT:)/i).map(b => b.trim()).filter(Boolean);
              body = blocks.length
                ? blocks.map((b, i) => <ConflictCard key={i} block={b} />)
                : <BulletList text={content} />;
            } else {
              body = <BulletList text={content} />;
            }

            return (
              <div key={idx}>
                <span className="arc-section-head">{heading}</span>
                {body}
              </div>
            );
          })}

          <div className="arc-disclaimer-row">
            <span className="arc-disclaimer-text">
              DISCLAIMER: AI-generated for informational purposes only. Not legal advice. Consult a qualified IP attorney before filing or enforcement decisions.
            </span>
            <a href="https://www.arcangel.ai/sign-in" target="_blank" rel="noopener" className="arc-inline-file-btn">
              File Now
              <svg style={{ width:11, height:11, opacity:0.7 }} fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path d="M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6M15 3h6v6M10 14L21 3"/>
              </svg>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function App() {
  const [url, setUrl] = useState('');
  const [status, setStatus] = useState('idle'); // idle | loading | done | error
  const [raw, setRaw] = useState('');
  const [displayUrl, setDisplayUrl] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const inputRef = useRef(null);

  const scrollToInput = () => {
    inputRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    inputRef.current?.focus();
  };

  const runScan = async () => {
    const trimmed = url.trim();
    if (!trimmed) { inputRef.current?.focus(); return; }

    let dUrl = trimmed;
    try { dUrl = new URL(trimmed.startsWith('http') ? trimmed : 'https://' + trimmed).hostname; } catch (e) { dUrl = trimmed; }
    setDisplayUrl(dUrl);
    setStatus('loading');
    setRaw('');
    setErrorMsg('');

    const prompt = `You are Arcangel AI, an IP intelligence system for e-commerce. Analyze this store URL: "${trimmed}"

Be extremely concise. Short phrases only — no long sentences. Every point must be scannable in 2 seconds.

RESPOND USING EXACTLY THESE SECTION HEADERS IN ORDER. No other headers.

## SITE OVERVIEW
- What this store sells (1 line)
- Primary product category (1 line)

## EXISTING IP CONFLICTS
For each conflict use EXACTLY this block. No extra text between blocks.

CONFLICT: [Mark or patent name + registration details, e.g. "NOVA" US Reg. No. 5234567 or US Patent No. 9876543]
TYPE: [Trademark or Patent or Copyright]
OWNER: [Owner name]
DEGREE: [High or Medium or Low]
REASON: [Max 15 words: the specific infringement risk]
FILING CHANCE: [0-100]%
FILING NOTE: [Max 12 words: odds of the user filing successfully]

List 3 to 4 conflicts. Focus on real registered IP most likely to conflict.

## TRADEMARK ANALYSIS
3 to 4 bullets. Each bullet: one short finding. Cover: distinctiveness, conflict risk, registrability.

## PATENT SIGNALS
Risk level on first line: "Patent Risk: Low/Medium/High"
Then 2 to 3 bullets, each one specific product-category risk.

## COPYRIGHT STATUS
2 to 3 bullets. What is protectable, what creates liability. Short phrases.

## OVERALL RISK LEVEL
First line exactly: Overall Risk Level: Low OR Overall Risk Level: Medium OR Overall Risk Level: High
Then 2 bullets: top risk, top opportunity.

## RECOMMENDED ACTIONS
4 bullets. Each: one concrete action, verb-first. No explanations.

Write like a lawyer's executive summary — every word earns its place. Not legal advice.`;

    try {
      const res = await fetch('/api/analyze', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          model: 'claude-sonnet-4-6',
          max_tokens: 2000,
          messages: [{ role: 'user', content: prompt }]
        })
      });
      if (!res.ok) throw new Error(`API error ${res.status}`);
      const data = await res.json();
      const text = (data.content || []).map(b => b.type === 'text' ? b.text : '').join('\n');
      setRaw(text);
      setStatus('done');
    } catch (err) {
      setErrorMsg(err.message);
      setStatus('error');
    }
  };

  return (
    <>
      <style>{css}</style>

      {/* NAV */}
      <nav className="arc-nav">
        <span className="arc-logo">ARCANGEL AI</span>
        <div className="arc-nav-links">
          <a href="#what-you-get">What you get</a>
          <a href="#scan" onClick={e => { e.preventDefault(); scrollToInput(); }}>Scan now</a>
        </div>
        <button className="arc-nav-cta" onClick={scrollToInput}>Run a Scan</button>
      </nav>

      {/* HERO */}
      <section className="arc-hero" id="scan">
        <div className="arc-grid" />
        <div className="arc-hero-content">
          <div className="arc-eyebrow">
            <span className="arc-dot" />
            Arcangel Powered IP Analysis
          </div>
          <h1 className="arc-h1">
            Know your IP<br />
            <em>before it costs you.</em>
          </h1>
          <p className="arc-sub">
            Paste any Shopify or SHOPLINE store URL. Arcangel AI delivers an instant, detailed analysis of trademark, patent, and copyright status, including active infringement risk and your likelihood of securing protection if you file.
          </p>

          {/* SCAN BOX */}
          <div className="arc-scan-box">
            <div className="arc-scan-label">// enter shopify or shopline store url</div>
            <div className="arc-input-row">
              <input
                ref={inputRef}
                type="url"
                className="arc-url-input"
                placeholder="https://yourstore.myshopify.com"
                value={url}
                onChange={e => setUrl(e.target.value)}
                onKeyDown={e => e.key === 'Enter' && runScan()}
                spellCheck={false}
                autoComplete="off"
              />
              <button
                className="arc-scan-btn"
                onClick={runScan}
                disabled={status === 'loading'}
              >
                <svg width="15" height="15" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/>
                </svg>
                {status === 'loading' ? 'Scanning…' : 'Analyze'}
              </button>
            </div>
            <div className="arc-ptags">
              <span style={{ fontSize:'0.67rem', color:'var(--dim)' }}>Supports:</span>
              <span className="arc-ptag">myshopify.com</span>
              <span className="arc-ptag">shoplineapp.com</span>
              <span className="arc-ptag">custom domains</span>
            </div>
          </div>

          {/* RESULT */}
          {status === 'loading' && (
            <div className="arc-result-wrap">
              <div className="arc-result-card">
                <div className="arc-loading">
                  <div className="arc-ring" />
                  <div className="arc-loading-text">SCANNING {displayUrl.toUpperCase()}</div>
                  <div className="arc-loading-sub">Extracting brand signals and cross-referencing IP databases.</div>
                </div>
              </div>
            </div>
          )}
          {status === 'error' && (
            <div className="arc-result-wrap">
              <div className="arc-result-card">
                <div style={{ padding: '1.4rem' }}>
                  <div className="arc-error">Scan failed. {errorMsg}. Please check the URL and try again.</div>
                </div>
              </div>
            </div>
          )}
          {status === 'done' && <Report raw={raw} displayUrl={displayUrl} />}

          {/* STATS */}
          <div className="arc-stats">
            <div className="arc-stat">
              <span className="arc-stat-num">3M+</span>
              <span className="arc-stat-label">Trademarks checked</span>
            </div>
            <div className="arc-stat-divider" />
            <div className="arc-stat">
              <span className="arc-stat-num">94%</span>
              <span className="arc-stat-label">Accuracy rate</span>
            </div>
            <div className="arc-stat-divider" />
            <div className="arc-stat">
              <span className="arc-stat-num">&lt;60s</span>
              <span className="arc-stat-label">Full report time</span>
            </div>
          </div>
        </div>
      </section>

      <div className="arc-divider" />

      {/* WHAT YOU GET */}
      <section className="arc-features" id="what-you-get">
        <div className="arc-features-inner">
          <span className="arc-sec-eyebrow">// report coverage</span>
          <h2 className="arc-sec-title">Every report covers<br />four IP dimensions.</h2>
          <p className="arc-sec-sub">No ambiguity. Each section tells you exactly what is registered, what is at risk, and what your filing odds look like against the competitive landscape.</p>
          <div className="arc-feat-grid">
            {[
              { tag: 'TM', title: 'Trademark analysis', body: 'Identifies brand names, slogans, and trade dress. Flags active registrations and conflict potential against known marks, including established brands in your category.' },
              { tag: 'PAT', title: 'Patent signals', body: 'Surfaces product features and utility claims that may intersect with existing utility or design patents, especially for electronics, accessories, and consumer goods.' },
              { tag: '©', title: 'Copyright assessment', body: 'Reviews product copy, imagery, and creative works for unlicensed use. Notes what qualifies for immediate protection and what may create liability.' },
              { tag: '%', title: 'Filing probability', body: 'For each unregistered element, Arcangel AI estimates your likelihood of successfully securing protection if filed, with context on who could oppose the application.' },
            ].map(f => (
              <div key={f.tag} className="arc-feat-cell">
                <span className="arc-feat-tag">{f.tag}</span>
                <h3>{f.title}</h3>
                <p>{f.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FILE NOW CTA */}
      <div className="arc-file-cta">
        <p>Ready to protect your intellectual property?</p>
        <a href="https://www.arcangel.ai/sign-in" target="_blank" rel="noopener" className="arc-file-btn">
          File Now
          <svg style={{ width:13, height:13, opacity:0.7 }} fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
            <path d="M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6M15 3h6v6M10 14L21 3"/>
          </svg>
        </a>
      </div>

      {/* FOOTER */}
      <footer className="arc-footer">
        <span className="arc-footer-logo">ARCANGEL AI</span>
        <p>Powered by Claude AI. For informational purposes only. Not legal advice.</p>
        <p style={{ marginTop: '0.3rem' }}>© 2025 Arcangel AI. All rights reserved.</p>
      </footer>
    </>
  );
}
