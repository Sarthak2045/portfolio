import React, { useState, useEffect, useRef } from 'react';

const GlobalStyles = () => (
  <style>{`
    @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,700;1,400;1,700&family=Space+Grotesk:wght@300;400;500&family=Space+Mono:wght@400&display=swap');

    :root {
      --bg:       #0a0a0a;
      --bg2:      #111111;
      --surface:  #161616;
      --text:     #f0ede8;
      --muted:    #888880;
      --faint:    #444440;
      --accent:   #f0ede8;
      --border:   rgba(240,237,232,0.08);
      --border-hi:rgba(240,237,232,0.2);
      --serif:    'Playfair Display', Georgia, serif;
      --sans:     'Space Grotesk', system-ui, sans-serif;
      --mono:     'Space Mono', monospace;
    }

    *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
    html { scroll-behavior: smooth; }

    body {
      font-family: var(--sans);
      background: var(--bg);
      color: var(--text);
      overflow-x: hidden;
      cursor: none;
      -webkit-font-smoothing: antialiased;
    }

    /* grain overlay */
    body::before {
      content: '';
      position: fixed; inset: 0; z-index: 9999;
      pointer-events: none;
      opacity: 0.04;
      background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.75' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E");
    }

    /* cursor */
    .cursor-dot {
      position: fixed; top: 0; left: 0; pointer-events: none; z-index: 99999;
      width: 6px; height: 6px; border-radius: 50%;
      background: var(--text);
      transform: translate(-50%, -50%);
      transition: transform 0.15s ease;
    }
    .cursor-ring {
      position: fixed; top: 0; left: 0; pointer-events: none; z-index: 99998;
      width: 32px; height: 32px; border-radius: 50%;
      border: 1px solid rgba(240,237,232,0.35);
      transform: translate(-50%, -50%);
      transition: width 0.4s ease, height 0.4s ease, opacity 0.4s,
                  top 0.13s ease, left 0.13s ease, border-color 0.3s;
    }
    .cursor-ring.hovered { width: 52px; height: 52px; border-color: rgba(240,237,232,0.6); }

    /* navbar */
    .navbar {
      position: fixed; top: 0; left: 0; right: 0; z-index: 1000;
      display: flex; align-items: center; justify-content: space-between;
      padding: 2rem 4rem;
      transition: padding 0.4s, background 0.4s, border-color 0.4s;
      border-bottom: 1px solid transparent;
    }
    .navbar.scrolled {
      padding: 1.2rem 4rem;
      background: rgba(10,10,10,0.9);
      backdrop-filter: blur(20px);
      border-bottom-color: var(--border);
    }
    .nav-logo {
      font-family: var(--serif); font-size: 1.25rem; font-weight: 400;
      color: var(--text); cursor: none; user-select: none; letter-spacing: 0.02em;
    }
    .nav-logo em { font-style: italic; }
    .nav-links { display: flex; gap: 2.8rem; list-style: none; }
    .nav-links a {
      font-family: var(--mono); font-size: 0.68rem; letter-spacing: 0.1em; text-transform: uppercase;
      color: var(--muted); text-decoration: none; cursor: none; transition: color 0.2s;
    }
    .nav-links a:hover { color: var(--text); }
    .nav-resume {
      font-family: var(--mono); font-size: 0.68rem; letter-spacing: 0.08em;
      text-transform: uppercase; color: var(--muted); text-decoration: none;
      border: 1px solid var(--border); padding: 0.55rem 1.1rem;
      cursor: none; transition: all 0.2s; display: inline-flex; align-items: center; gap: 6px;
    }
    .nav-resume:hover { color: var(--text); border-color: var(--border-hi); }

    /* hero */
    .hero {
      min-height: 100vh; display: flex; flex-direction: column;
      justify-content: flex-end; padding: 0 4rem 5rem; position: relative;
    }
    .hero-label {
      font-family: var(--mono); font-size: 0.68rem; letter-spacing: 0.14em;
      text-transform: uppercase; color: var(--muted); margin-bottom: 2.5rem;
    }
    .hero-name {
      font-family: var(--serif);
      font-size: clamp(5rem, 11.5vw, 10.5rem);
      font-weight: 700; line-height: 0.88; letter-spacing: -0.03em;
      color: var(--text);
    }
    .hero-name .italic { font-style: italic; font-weight: 400; color: var(--muted); }
    .hero-divider {
      margin-top: 3rem; padding-top: 2rem;
      border-top: 1px solid var(--border);
      display: flex; justify-content: space-between; align-items: flex-end;
      flex-wrap: wrap; gap: 2rem;
    }
    .hero-sub {
      font-family: var(--mono); font-size: 0.78rem; color: var(--muted);
      max-width: 420px; line-height: 1.75; min-height: 1.4em;
    }
    .blink { animation: blink 1s steps(1) infinite; }
    @keyframes blink { 0%,49%{opacity:1} 50%,100%{opacity:0} }
    .hero-ctas { display: flex; gap: 1rem; flex-wrap: wrap; }
    .cta {
      font-family: var(--mono); font-size: 0.7rem; letter-spacing: 0.09em;
      text-transform: uppercase; cursor: none; text-decoration: none;
      transition: all 0.25s; padding: 0.9rem 2.2rem; border: 1px solid;
      display: inline-flex; align-items: center; gap: 8px; white-space: nowrap;
    }
    .cta-primary { background: var(--text); color: var(--bg); border-color: var(--text); }
    .cta-primary:hover { background: transparent; color: var(--text); }
    .cta-ghost { background: transparent; color: var(--muted); border-color: var(--border); }
    .cta-ghost:hover { color: var(--text); border-color: var(--border-hi); }

    .scroll-hint {
      position: absolute; bottom: 2.5rem; right: 4rem;
      font-family: var(--mono); font-size: 0.58rem; letter-spacing: 0.16em;
      text-transform: uppercase; color: var(--faint);
      writing-mode: vertical-rl;
      display: flex; flex-direction: column; align-items: center; gap: 8px;
    }
    .scroll-hint::before {
      content: ''; width: 1px; height: 44px;
      background: linear-gradient(to bottom, var(--faint), transparent);
      animation: pulse 2.4s ease-in-out infinite;
    }
    @keyframes pulse { 0%,100%{opacity:0.25} 50%{opacity:0.85} }

    /* sections */
    .section { max-width: 1120px; margin: 0 auto; padding: 9rem 4rem; }
    .sec-header { display: flex; align-items: baseline; gap: 1.6rem; margin-bottom: 5rem; }
    .sec-num { font-family: var(--mono); font-size: 0.58rem; color: var(--faint); letter-spacing: 0.12em; }
    .sec-title {
      font-family: var(--serif); font-size: 2.8rem; font-weight: 400;
      font-style: italic; letter-spacing: -0.01em; line-height: 1; color: var(--text);
    }
    .sec-rule { flex: 1; height: 1px; background: var(--border); }

    /* about */
    .about-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 7rem; align-items: start; }
    .about-body { font-size: 1rem; line-height: 2; color: var(--muted); font-weight: 300; }
    .about-body strong { color: var(--text); font-weight: 500; }
    .about-stats { display: flex; flex-direction: column; }
    .stat {
      padding: 1.5rem 0; border-bottom: 1px solid var(--border);
      display: flex; justify-content: space-between; align-items: baseline;
      transition: padding 0.2s, background 0.2s;
    }
    .stat:first-child { border-top: 1px solid var(--border); }
    .stat:hover { padding-left: 1rem; padding-right: 1rem; background: var(--surface); }
    .stat-n {
      font-family: var(--serif); font-size: 3rem; font-style: italic;
      font-weight: 400; color: var(--text);
    }
    .stat-l { font-family: var(--mono); font-size: 0.68rem; color: var(--muted); letter-spacing: 0.05em; text-transform: uppercase; }

    /* skills */
    .skills-wrap { display: flex; flex-wrap: wrap; border: 1px solid var(--border); }
    .skill-item {
      padding: 0.9rem 1.5rem; border-right: 1px solid var(--border); border-bottom: 1px solid var(--border);
      font-family: var(--mono); font-size: 0.75rem; color: var(--muted);
      cursor: none; transition: all 0.2s; letter-spacing: 0.03em;
    }
    .skill-item:hover { color: var(--text); background: var(--surface); }

    /* timeline */
    .timeline { display: flex; flex-direction: column; }
    .tl-row {
      display: grid; grid-template-columns: 175px 1fr;
      gap: 3.5rem; padding: 3rem 0; border-bottom: 1px solid var(--border);
    }
    .tl-row:first-child { border-top: 1px solid var(--border); }
    .tl-aside { font-family: var(--mono); font-size: 0.66rem; color: var(--faint); letter-spacing: 0.06em; line-height: 1.9; padding-top: 0.2rem; }
    .tl-org { color: var(--muted); margin-top: 0.4rem; font-size: 0.63rem; }
    .tl-title { font-family: var(--serif); font-size: 1.55rem; font-weight: 400; margin-bottom: 0.4rem; line-height: 1.2; }
    .tl-sub { font-family: var(--mono); font-size: 0.64rem; text-transform: uppercase; letter-spacing: 0.1em; color: var(--faint); margin-bottom: 1rem; }
    .tl-desc { font-size: 0.88rem; line-height: 1.9; color: var(--muted); font-weight: 300; }
    .tl-desc strong { color: var(--text); font-weight: 500; }

    /* projects */
    .proj-list { display: flex; flex-direction: column; border-top: 1px solid var(--border); }
    .proj-row {
      display: grid; grid-template-columns: 1fr auto; gap: 2rem;
      padding: 3rem 0; border-bottom: 1px solid var(--border);
      align-items: start; cursor: none; transition: all 0.25s;
    }
    .proj-row:hover { padding-left: 1.2rem; padding-right: 1.2rem; background: var(--surface); }
    .proj-num { font-family: var(--mono); font-size: 0.58rem; color: var(--faint); margin-bottom: 0.8rem; letter-spacing: 0.1em; }
    .proj-title { font-family: var(--serif); font-size: 1.75rem; font-weight: 400; margin-bottom: 0.4rem; line-height: 1.15; }
    .proj-stack { font-family: var(--mono); font-size: 0.64rem; color: var(--faint); margin-bottom: 1rem; letter-spacing: 0.05em; }
    .proj-desc { font-size: 0.88rem; line-height: 1.9; color: var(--muted); max-width: 580px; font-weight: 300; }
    .proj-link {
      font-family: var(--mono); font-size: 0.64rem; letter-spacing: 0.08em;
      text-transform: uppercase; color: var(--muted); text-decoration: none;
      border: 1px solid var(--border); padding: 0.65rem 1.2rem;
      cursor: none; transition: all 0.2s; height: fit-content; white-space: nowrap;
      display: inline-flex; align-items: center; gap: 6px;
    }
    .proj-link:hover { color: var(--text); border-color: var(--border-hi); }

    /* lists */
    .list-rows { display: flex; flex-direction: column; border-top: 1px solid var(--border); }
    .list-row {
      display: flex; justify-content: space-between; align-items: center;
      padding: 1.35rem 0; border-bottom: 1px solid var(--border);
      gap: 1.5rem; cursor: none; transition: all 0.2s;
    }
    .list-row:hover { padding-left: 1rem; padding-right: 1rem; background: var(--surface); }
    .list-primary { font-size: 0.95rem; font-weight: 300; }
    .list-meta { font-family: var(--mono); font-size: 0.64rem; color: var(--faint); display: flex; gap: 1.5rem; align-items: center; white-space: nowrap; }
    .list-hi { color: var(--muted); }

    /* contact */
    .contact-section { max-width: 1120px; margin: 0 auto; padding: 2rem 4rem 10rem; }
    .contact-card {
      border: 1px solid var(--border); padding: 6rem;
      display: grid; grid-template-columns: 1fr auto; gap: 5rem; align-items: center;
      background: var(--surface);
    }
    .contact-tag { font-family: var(--mono); font-size: 0.64rem; color: var(--faint); letter-spacing: 0.14em; text-transform: uppercase; margin-bottom: 1.6rem; }
    .contact-heading {
      font-family: var(--serif); font-size: clamp(2.2rem, 4.5vw, 3.6rem);
      font-weight: 700; line-height: 1.05; letter-spacing: -0.02em; margin-bottom: 1.2rem;
    }
    .contact-heading em { font-style: italic; font-weight: 400; }
    .contact-sub { font-size: 0.9rem; color: var(--muted); line-height: 1.8; font-weight: 300; max-width: 340px; }
    .contact-right { display: flex; flex-direction: column; gap: 1.2rem; align-items: flex-end; }
    .email-btn {
      display: inline-flex; align-items: center; gap: 10px;
      background: none; border: 1px solid var(--border);
      color: var(--text); cursor: none; font-family: var(--mono); font-size: 0.72rem;
      padding: 1rem 1.5rem; transition: all 0.25s; white-space: nowrap; letter-spacing: 0.02em;
    }
    .email-btn:hover { border-color: var(--border-hi); background: rgba(240,237,232,0.04); }
    .social-strip { display: flex; gap: 0.5rem; }
    .soc-btn {
      width: 44px; height: 44px; border: 1px solid var(--border);
      display: flex; align-items: center; justify-content: center;
      color: var(--muted); text-decoration: none; cursor: none; transition: all 0.2s;
    }
    .soc-btn:hover { border-color: var(--border-hi); color: var(--text); }

    /* footer */
    .footer-bar {
      border-top: 1px solid var(--border); padding: 1.5rem 4rem;
      display: flex; justify-content: space-between; align-items: center;
      font-family: var(--mono); font-size: 0.6rem; color: var(--faint); letter-spacing: 0.08em;
    }
    .hi { color: var(--muted); }

    /* reveal */
    .reveal { opacity: 0; transform: translateY(22px); transition: opacity 1s cubic-bezier(0.16,1,0.3,1), transform 1s cubic-bezier(0.16,1,0.3,1); }
    .reveal.in { opacity: 1; transform: translateY(0); }

    /* mobile */
    @media (max-width: 768px) {
      body { cursor: auto; }
      .cursor-dot, .cursor-ring { display: none; }
      a, button { cursor: pointer !important; }
      .navbar, .hero, .section, .contact-section, .footer-bar { padding-left: 1.5rem; padding-right: 1.5rem; }
      .navbar.scrolled { padding-left: 1.5rem; padding-right: 1.5rem; }
      .nav-links { display: none; }
      .hero-name { font-size: 3.8rem; }
      .hero-divider { padding-top: 1.5rem; margin-top: 2rem; }
      .about-grid { grid-template-columns: 1fr; gap: 3.5rem; }
      .tl-row { grid-template-columns: 1fr; gap: 0.5rem; }
      .proj-row { grid-template-columns: 1fr; }
      .contact-card { grid-template-columns: 1fr; padding: 2.5rem 1.5rem; gap: 2.5rem; }
      .contact-right { align-items: flex-start; }
      .scroll-hint { display: none; }
    }
  `}</style>
);

const Cursor = () => {
  const dotRef  = useRef(null);
  const ringRef = useRef(null);
  useEffect(() => {
    const mv = e => {
      if (dotRef.current)  { dotRef.current.style.left = `${e.clientX}px`; dotRef.current.style.top = `${e.clientY}px`; }
      if (ringRef.current) { ringRef.current.style.left = `${e.clientX}px`; ringRef.current.style.top = `${e.clientY}px`; }
    };
    const on  = () => ringRef.current?.classList.add('hovered');
    const off = () => ringRef.current?.classList.remove('hovered');
    window.addEventListener('mousemove', mv);
    document.querySelectorAll('a,button,.cta,.skill-item,.proj-row,.list-row,.soc-btn,.email-btn,.stat')
      .forEach(el => { el.addEventListener('mouseenter', on); el.addEventListener('mouseleave', off); });
    return () => window.removeEventListener('mousemove', mv);
  });
  return (<><div ref={dotRef} className="cursor-dot" /><div ref={ringRef} className="cursor-ring" /></>);
};

const Reveal = ({ children, delay = 0 }) => {
  const [vis, setVis] = useState(false);
  const ref = useRef(null);
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setVis(true); }, { threshold: 0.06 });
    if (ref.current) obs.observe(ref.current);
    return () => ref.current && obs.unobserve(ref.current);
  }, []);
  return <div ref={ref} className={`reveal ${vis ? 'in' : ''}`} style={{ transitionDelay: `${delay}ms` }}>{children}</div>;
};

const Typewriter = ({ roles }) => {
  const [idx, setIdx] = useState(0);
  const [sub, setSub] = useState(0);
  const [rev, setRev] = useState(false);
  useEffect(() => {
    if (sub === roles[idx].length + 1 && !rev) { setTimeout(() => setRev(true), 1600); return; }
    if (sub === 0 && rev) { setRev(false); setIdx(p => (p + 1) % roles.length); return; }
    const t = setTimeout(() => setSub(p => p + (rev ? -1 : 1)), rev ? 20 : 58);
    return () => clearTimeout(t);
  }, [sub, idx, rev, roles]);
  return <div className="hero-sub">{roles[idx].substring(0, sub)}<span className="blink">|</span></div>;
};

const SH = ({ n, t }) => (
  <div className="sec-header">
    <span className="sec-num">{n}</span>
    <h2 className="sec-title">{t}</h2>
    <div className="sec-rule" />
  </div>
);

const Copy     = () => <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>;
const Github   = () => <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"/></svg>;
const Linkedin = () => <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/></svg>;
const Twitter  = () => <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M23 3a10.9 10.9 0 0 1-3.14 1.53 4.48 4.48 0 0 0-7.86 3v1A10.66 10.66 0 0 1 3 4s-4 9 5 13a11.64 11.64 0 0 1-7 2c9 5 20 0 20-11.5a4.5 4.5 0 0 0-.08-.83A7.72 7.72 0 0 0 23 3z"/></svg>;
const Mail     = () => <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>;
const Arrow    = () => <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>;
const FileIco  = () => <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/></svg>;

export default function App() {
  const [scrolled, setScrolled] = useState(false);
  const [copied,   setCopied]   = useState(false);

  useEffect(() => {
    const h = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', h);
    return () => window.removeEventListener('scroll', h);
  }, []);

  const go = id => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });

  const copyEmail = () => {
    navigator.clipboard.writeText('sarthakthakur2045@gmail.com');
    setCopied(true); setTimeout(() => setCopied(false), 2200);
  };

  const skills = [
  'Python',
  'JavaScript',
  'React.js',
  'React Native',
  'Node.js',
  'Express.js',
  'FastAPI',
  'LangChain',
  'LangGraph',
  'Agentic AI',
  'RAG',
  'FAISS',
  'ChromaDB',
  'AWS Bedrock',
  'Llama 3.2',
  'Ollama',
  'SQLite',
  'SQL / MySQL',
  'MongoDB',
  'Firebase',
  'Scikit-Learn',
  'NumPy',
  'Pandas',
  'Git / GitHub',
  'Streamlit',
];

  const projects = [
  {
    id: 1,
    title: 'AI Kitchen Management & POS System',
    desc: 'Production AI pipeline powered by AWS Bedrock (Qwen) that autonomously processes 100+ vendor emails daily, extracting quantities, ETAs, and logistics data with zero manual intervention. Includes Firebase-backed duplicate prevention and a React Native dispatcher dashboard used in real kitchen operations.',
    stack: 'Node.js · AWS Bedrock · Firebase · React Native',
    repo: 'https://github.com/Sarthak2045',
  },
  {
    id: 2,
    title: 'ResearchMind AI',
    desc: 'Fully local Agentic AI research engine built using LangGraph, FastAPI, SQLite, Ollama, and Llama 3.2. Features Planner → Search → Synthesizer → Report Generator workflows with self-evaluation and iterative research loops, compressing hours of manual research into minutes.',
    stack: 'LangGraph · FastAPI · SQLite · Ollama · Llama 3.2',
    repo: 'https://github.com/Sarthak2045',
  },
  {
    id: 3,
    title: 'Multi-PDF Research Assistant',
    desc: 'NotebookLM-style RAG application supporting multi-document querying using FAISS and ChromaDB vector databases. Includes semantic retrieval, citation tracing, cross-document comparison, and deployment on Hugging Face Spaces.',
    stack: 'LangChain · RAG · FAISS · ChromaDB · OpenAI',
    repo: 'https://github.com/Sarthak2045',
  },
];

  const certs = [
  { id:1, title:'Software Engineering Job Simulation', issuer:'Goldman Sachs' },
  { id:2, title:'Data Visualization', issuer:'IBM' },
  { id:3, title:'Full Stack Development', issuer:'Udemy' },
  { id:4, title:'Python Programming', issuer:'Certification' },
  { id:5, title:'Critical Thinking & Problem Solving', issuer:'RIT' },
  { id:6, title:'Claude Code in Action', issuer:'Anthropic' },
];

  const comps = [
    { event:'Google Gemini 3 Hackathon', place:'Devpost',       date:'2026' },
    { event:'TechXelerate',              place:'BITS Goa',       date:'2025' },
    { event:'Smart India Hackathon',     place:'National Level', date:'2025' },
    { event:'HackMitWpu',               place:'Pune',           date:'2024' },
  ];

  return (
    <>
      <GlobalStyles />
      <Cursor />

      <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
        <div className="nav-logo">Sarthak <em>T.</em></div>
        <ul className="nav-links">
          {['about','skills','experience','projects','contact'].map(s => (
            <li key={s}><a onClick={() => go(s)}>{s}</a></li>
          ))}
        </ul>
        <a href="/resume.pdf" download className="nav-resume"><FileIco /> Resume</a>
      </nav>

      <section className="hero">
        <div className="hero-label">Open to work &amp; collaborations</div>
        <h1 className="hero-name">
          Sarthak<br /><span className="italic">Thakur</span>
        </h1>
        <div className="hero-divider">
          <Typewriter roles={[
  'AI Engineer',
  'Generative AI Engineer'
]} />
          <div className="hero-ctas">
            <button className="cta cta-primary" onClick={() => go('projects')}>Selected Work</button>
            <a href="/resume.pdf" download className="cta cta-ghost">Resume</a>
          </div>
        </div>
        <div className="scroll-hint">scroll</div>
      </section>

      <section id="about" className="section">
        <Reveal>
          <SH n="01" t="About" />
          <div className="about-grid">
            <p className="about-body">
              I'm a <strong>final-year BCA student at MIT-WPU</strong> focused on Applied AI Engineering, Agentic AI, RAG systems, and Full-Stack Development. I've shipped a freelance AI production system using AWS Bedrock, built a fully local autonomous multi-agent research engine using LangGraph and Llama 3.2, and currently serve as a <strong>Google Student Ambassador</strong>, leading technical workshops and mentoring student builders across Google Cloud and Firebase ecosystems.
            </p>
            <div className="about-stats">
              {[
 ['500+','Students reached'],
 ['15+','Workshops led'],
 ['100+','Community members'],
 ['3','AI systems shipped']
].map(([n,l]) => (
                <div key={l} className="stat">
                  <span className="stat-n">{n}</span>
                  <span className="stat-l">{l}</span>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </section>

      <section id="skills" className="section">
        <Reveal>
          <SH n="02" t="Expertise" />
          <div className="skills-wrap">
            {skills.map((s,i) => <div key={i} className="skill-item">{s}</div>)}
          </div>
        </Reveal>
      </section>

      <section id="experience" className="section">
        <Reveal>
          <SH n="03" t="Experience" />
          <div className="timeline">
            <div className="tl-row">
              <div className="tl-aside">
                Aug 2025 — Present
                <div className="tl-org">Google India · Remote</div>
              </div>
              <div>
                <div className="tl-title">Google Student Ambassador</div>
                <div className="tl-sub">Developer Relations</div>
                <p className="tl-desc">
                  Lead campus initiatives promoting Google technologies to <strong>500+ students</strong> through monthly technical workshops.
                  Mentoring students in building projects with <strong>Google Cloud Platform, Firebase</strong>, and Android tools,
                  driving adoption of Google's AI and Gemini ecosystem across MIT-WPU.
                </p>
              </div>
            </div>
          </div>
        </Reveal>
      </section>

      <section id="projects" className="section">
        <Reveal>
          <SH n="04" t="Projects" />
          <div className="proj-list">
            {projects.map((p,i) => (
              <div key={p.id} className="proj-row">
                <div>
                  <div className="proj-num">Project {String(i+1).padStart(2,'0')}</div>
                  <div className="proj-title">{p.title}</div>
                  <div className="proj-stack">{p.stack}</div>
                  <div className="proj-desc">{p.desc}</div>
                </div>
                <a href={p.repo} target="_blank" rel="noopener noreferrer" className="proj-link">
                  GitHub <Arrow />
                </a>
              </div>
            ))}
          </div>
        </Reveal>
      </section>

      <section id="education" className="section">
        <Reveal>
          <SH n="05" t="Education" />
          <div className="timeline">
            <div className="tl-row">
              <div className="tl-aside">2023 — 2026<div className="tl-org">Pune, India</div></div>
              <div>
                <div className="tl-title">Bachelor of Computer Applications</div>
                <div className="tl-sub">MIT World Peace University — AI & Machine Learning</div>
                <p className="tl-desc">
                  Coursework: Data Structures, Algorithms, Database Management, Web Technologies, and Machine Learning. Served as <strong>Vice President & Co-founder</strong> of the Unsupervised Learners Club (2024–2025), building a community of 100+ members, running 15+ workshops, and increasing project participation by 40%.
                </p>
              </div>
            </div>
            <div className="tl-row">
              <div className="tl-aside">2021 — 2023<div className="tl-org">Pune, India</div></div>
              <div>
                <div className="tl-title">Higher Secondary Education</div>
                <div className="tl-sub">Maharashtra Institute of Technology — Computer Science</div>
              </div>
            </div>
          </div>
        </Reveal>
      </section>

      <section id="competitions" className="section">
        <Reveal>
          <SH n="06" t="Competitions" />
          <div className="list-rows">
            {comps.map((c,i) => (
              <div key={i} className="list-row">
                <span className="list-primary">{c.event}</span>
                <div className="list-meta"><span className="list-hi">{c.place}</span><span>{c.date}</span></div>
              </div>
            ))}
          </div>
        </Reveal>
      </section>

      <section id="certs" className="section">
        <Reveal>
          <SH n="07" t="Certifications" />
          <div className="list-rows">
            {certs.map(c => (
              <div key={c.id} className="list-row">
                <span className="list-primary">{c.title}</span>
                <div className="list-meta"><span className="list-hi">{c.issuer}</span></div>
              </div>
            ))}
          </div>
        </Reveal>
      </section>

      <section id="contact" className="contact-section">
        <Reveal>
          <div className="contact-card">
            <div>
              <div className="contact-tag">Let's build together</div>
              <h2 className="contact-heading">
                Have something<br /><em>interesting</em> in mind?
              </h2>
              <p className="contact-sub">
                Open to freelance projects, full-time roles, and collaborations on ideas worth shipping.
                Drop a message and let's make it real.
              </p>
            </div>
            <div className="contact-right">
              <button className="email-btn" onClick={copyEmail}>
                <span>{copied ? '✓ Copied!' : 'sarthakthakur2045@gmail.com'}</span><Copy />
              </button>
              <div className="social-strip">
                <a href="https://github.com/Sarthak2045"              target="_blank" rel="noopener noreferrer" className="soc-btn"><Github   /></a>
                <a href="https://www.linkedin.com/in/sarthak-thakur/" target="_blank" rel="noopener noreferrer" className="soc-btn"><Linkedin /></a>
                <a href="https://x.com/Sarthakt20"                    target="_blank" rel="noopener noreferrer" className="soc-btn"><Twitter  /></a>
                <a href="mailto:sarthakthakur2045@gmail.com"                                                    className="soc-btn"><Mail     /></a>
              </div>
            </div>
          </div>
        </Reveal>
      </section>

      <footer className="footer-bar">
        <span>© 2026 <span className="hi">Sarthak Thakur</span></span>
        <span>Pune, India · <span className="hi">MIT-WPU</span></span>
      </footer>
    </>
  );
}