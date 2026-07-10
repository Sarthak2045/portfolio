import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowUpRight,
  BrainCircuit,
  BriefcaseBusiness,
  Check,
  ChevronRight,
  Cloud,
  Code2,
  Copy,
  Database,
  Download,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Network,
  Phone,
  Sparkles,
  Workflow,
} from 'lucide-react';
import './App.css';

const styles = `
  @import url('https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@500;700&family=JetBrains+Mono:wght@400;500;700&family=Inter:wght@400;500;600;700;800&display=swap');

  :root {
    --page: #fafafa;
    --paper: #ffffff;
    --paper-soft: #f4f4f3;
    --ink: #0a0a0a;
    --ink-soft: #2b2b2b;
    --muted: #6d6d6a;
    --faint: #9c9c98;
    --line: rgba(10, 10, 10, 0.1);
    --line-strong: rgba(10, 10, 10, 0.22);
    --sage: #d4d4d1;
    --clay: #c7c7c3;
    --steel: #b8b8b4;
    --lemon: #dcdcd8;
    --accent-strong: #3f5b3a;
    --accent-soft: rgba(63, 91, 58, 0.09);
    --shadow: 0 24px 60px rgba(10, 10, 10, 0.07);
    --sans: 'Inter', system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
    --display: 'Space Grotesk', 'Inter', sans-serif;
    --mono: 'JetBrains Mono', ui-monospace, 'SF Mono', monospace;
  }

  * { box-sizing: border-box; }
  html { scroll-behavior: smooth; }
  body {
    margin: 0;
    background: var(--page);
    color: var(--ink);
    font-family: var(--sans);
    -webkit-font-smoothing: antialiased;
    overflow-x: hidden;
  }

  a { color: inherit; text-decoration: none; }
  button, a { -webkit-tap-highlight-color: transparent; }
  button { font: inherit; }

  .app-shell { min-height: 100vh; position: relative; }

  .nav {
    position: sticky;
    top: 0;
    z-index: 10;
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 1.5rem;
    padding: 1.1rem clamp(1.25rem, 4vw, 4rem);
    background: var(--page);
    border-bottom: 1px solid var(--line);
    transition: padding 0.25s;
  }
  .nav.scrolled { border-bottom-color: var(--line); padding-top: 0.85rem; padding-bottom: 0.85rem; }
  .brand { display: flex; align-items: center; gap: 0.7rem; font-weight: 800; letter-spacing: 0; }
  .brand-mark {
    width: 34px;
    height: 34px;
    display: grid;
    place-items: center;
    border: 1px solid var(--line-strong);
    background: var(--ink);
    color: var(--paper);
    border-radius: 50%;
    font-size: 0.84rem;
    transition: transform 0.4s ease, background 0.4s ease;
  }
  .brand:hover .brand-mark { transform: rotate(-14deg); background: var(--accent-strong); }
  .nav-links { display: flex; align-items: center; gap: 0.35rem; }
  .nav-links button {
    position: relative;
    border: 1px solid transparent;
    background: transparent;
    color: var(--muted);
    padding: 0.68rem 0.86rem;
    border-radius: 3px;
    cursor: pointer;
    font-size: 0.82rem;
    font-weight: 700;
    transition: color 0.2s, transform 0.2s;
  }
  .nav-links button::after {
    content: '';
    position: absolute;
    left: 0.86rem;
    right: 0.86rem;
    bottom: 0.42rem;
    height: 2px;
    background: var(--accent-strong);
    transform: scaleX(0);
    transform-origin: left;
    transition: transform 0.25s ease;
  }
  .nav-links button:hover::after { transform: scaleX(1); }
  .resume-chip {
    border: 1px solid transparent;
    background: transparent;
    color: var(--muted);
    padding: 0.68rem 0.86rem;
    border-radius: 3px;
    cursor: pointer;
    font-size: 0.82rem;
    font-weight: 700;
    transition: color 0.2s, background 0.2s, border-color 0.2s, transform 0.2s;
  }
  .nav-links button:hover, .resume-chip:hover {
    color: var(--ink);
    transform: translateY(-1px);
  }
  .resume-chip:hover {
    background: rgba(255, 255, 255, 0.76);
    border-color: var(--line);
  }
  .resume-chip {
    display: inline-flex;
    align-items: center;
    gap: 0.45rem;
    color: var(--ink);
    border-color: var(--line-strong);
    background: var(--paper);
  }

  .hero {
    max-width: 900px;
    margin: 0 auto;
    min-height: auto;
    padding: clamp(4rem, 8vw, 6rem) clamp(1.25rem, 4vw, 4rem) 4rem;
  }
  .eyebrow {
    display: inline-flex;
    align-items: center;
    gap: 0.55rem;
    width: fit-content;
    border: 1px solid var(--line);
    border-radius: 3px;
    padding: 0.5rem 0.78rem;
    background: rgba(255, 255, 255, 0.7);
    color: var(--ink-soft);
    font-size: 0.78rem;
    font-weight: 800;
  }
  .hero h1 {
    margin: 1.3rem 0 1.1rem;
    font-size: clamp(3rem, 7vw, 5.4rem);
    line-height: 0.98;
    letter-spacing: 0;
  }
  .hero-line-wrap { display: block; overflow: hidden; }
  .hero-line-wrap span {
    display: block;
    font-family: var(--display);
    font-style: normal;
    font-weight: 700;
    transform: translateY(110%);
    transition: transform 0.85s cubic-bezier(0.16, 1, 0.3, 1);
  }
  .reveal.in .hero-line-wrap:nth-child(2) span { transition-delay: 0.1s; }
  .reveal.in .hero-line-wrap span { transform: translateY(0); }
  .hero-copy {
    max-width: 680px;
    color: var(--ink-soft);
    font-size: clamp(1.06rem, 2vw, 1.28rem);
    line-height: 1.7;
    margin: 0 0 1.8rem;
  }
  .hero-copy strong { color: var(--ink); }
  .hero-actions, .contact-actions { display: flex; flex-wrap: wrap; gap: 0.75rem; }
  .btn {
    min-height: 46px;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 0.55rem;
    border-radius: 3px;
    border: 1px solid var(--line-strong);
    padding: 0.78rem 1.05rem;
    background: var(--paper);
    color: var(--ink);
    cursor: pointer;
    font-size: 0.88rem;
    font-weight: 800;
    transition: transform 0.2s, background 0.2s, box-shadow 0.2s;
  }
  .btn:hover { transform: translateY(-2px); box-shadow: 0 12px 30px rgba(13, 13, 13, 0.08); }
  .btn:active { transform: translateY(0); box-shadow: none; }
  .btn.dark { background: var(--ink); color: var(--paper); }
  .btn.subtle { background: rgba(255, 255, 255, 0.62); color: var(--ink-soft); }


  .section {
    max-width: 1240px;
    margin: 0 auto;
    padding: clamp(4.5rem, 8vw, 7rem) clamp(1.25rem, 4vw, 4rem);
  }
  .section-head {
    display: grid;
    grid-template-columns: auto 1fr;
    gap: 1rem;
    align-items: end;
    margin-bottom: 2rem;
  }
  .section-index { color: var(--accent-strong); font-size: 0.78rem; font-weight: 700; font-family: var(--mono); letter-spacing: 0.02em; }
  .section-index::before { content: '['; }
  .section-index::after { content: ']'; }
  .section-title {
    font-size: clamp(2.15rem, 5vw, 4.4rem);
    line-height: 0.95;
    margin: 0;
    letter-spacing: 0;
  }
  .section-title em { font-family: var(--display); font-style: normal; font-weight: 700; color: var(--accent-strong); }
  .section-line {
    grid-column: 1 / -1;
    height: 1px;
    background: var(--line);
    transform: scaleX(0);
    transform-origin: left;
    transition: transform 0.9s cubic-bezier(0.16, 1, 0.3, 1);
  }
  .reveal.in .section-line { transform: scaleX(1); }

  .about-grid {
    display: grid;
    grid-template-columns: minmax(0, 1fr) minmax(310px, 0.8fr);
    gap: clamp(1.5rem, 5vw, 4rem);
  }
  .lede em { font-family: var(--mono); font-style: normal; color: var(--accent-strong); font-weight: 500; background: var(--accent-soft); padding: 0.05em 0.3em; border-radius: 3px; }
  .lede {
    margin: 0;
    color: var(--ink-soft);
    font-size: clamp(1.12rem, 2vw, 1.45rem);
    line-height: 1.7;
  }
  .quick-facts {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    border: 1px solid var(--line);
    background: rgba(255, 255, 255, 0.56);
  }
  .fact {
    min-height: 132px;
    padding: 1.2rem;
    border-right: 1px solid var(--line);
    border-bottom: 1px solid var(--line);
  }
  .fact:nth-child(even) { border-right: 0; }
  .fact:nth-last-child(-n + 2) { border-bottom: 0; }
  .fact b { display: block; font-size: 2rem; margin-bottom: 0.5rem; font-family: var(--mono); font-weight: 700; color: var(--accent-strong); }
  .fact span { color: var(--muted); font-size: 0.82rem; line-height: 1.45; font-weight: 700; }

  .skills-grid { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 1rem; }
  .skill-group {
    border: 1px solid var(--line);
    border-radius: 8px;
    background: rgba(255, 255, 255, 0.66);
    padding: 1.1rem;
    transition: transform 0.2s, box-shadow 0.2s, border-color 0.2s;
  }
  .skill-group:hover { transform: translateY(-4px); box-shadow: var(--shadow); border-color: var(--line-strong); }
  .skill-heading { display: flex; align-items: center; gap: 0.65rem; font-weight: 800; margin-bottom: 1rem; }
  .skill-tags { display: flex; flex-wrap: wrap; gap: 0.48rem; }
  .tag {
    display: inline-flex;
    border: 1px solid var(--line);
    border-radius: 3px;
    padding: 0.42rem 0.58rem;
    color: var(--ink-soft);
    background: var(--paper);
    font-size: 0.76rem;
    font-weight: 700;
    transition: border-color 0.2s, color 0.2s, transform 0.2s;
  }
  .tag:hover { border-color: var(--accent-strong); color: var(--accent-strong); transform: translateY(-2px); }

  .timeline { border-top: 1px solid var(--line); }
  .timeline-row {
    position: relative;
    display: grid;
    grid-template-columns: 240px minmax(0, 1fr);
    gap: 2rem;
    padding: 2rem 0 2rem 1rem;
    margin-left: -1rem;
    border-bottom: 1px solid var(--line);
    border-left: 2px solid transparent;
    transition: border-left-color 0.25s, background 0.25s;
  }
  .timeline-row:hover {
    border-left-color: var(--accent-strong);
    background: var(--accent-soft);
  }
  .time {
    color: var(--muted);
    font-size: 0.82rem;
    font-weight: 800;
    line-height: 1.7;
  }
  .time span { display: block; color: var(--faint); font-weight: 700; }
  .timeline-row h3, .project-card h3 { margin: 0; font-size: 1.35rem; letter-spacing: 0; }
  .role-sub { margin: 0.4rem 0 1rem; color: var(--muted); font-weight: 800; }
  .timeline-row ul, .project-card ul {
    margin: 0;
    padding-left: 1.1rem;
    color: var(--ink-soft);
    line-height: 1.75;
  }
  .timeline-row li + li, .project-card li + li { margin-top: 0.45rem; }

  .projects-grid {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 1rem;
  }
  .project-card {
    position: relative;
    min-height: 100%;
    display: flex;
    flex-direction: column;
    gap: 1rem;
    border: 1px solid var(--line);
    border-radius: 8px;
    background: rgba(255, 255, 255, 0.72);
    padding: 1.25rem;
    overflow: hidden;
    transition: transform 0.2s, box-shadow 0.2s;
  }
  .project-card::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    height: 3px;
    background: var(--accent-strong);
    transform: scaleX(0);
    transform-origin: left;
    transition: transform 0.3s ease;
  }
  .project-card:hover::before { transform: scaleX(1); }
  .project-card::after {
    content: '';
    position: absolute;
    inset: 0;
    background: radial-gradient(240px circle at var(--mx, 50%) var(--my, 50%), rgba(63, 91, 58, 0.08), transparent 70%);
    opacity: 0;
    transition: opacity 0.3s ease;
    pointer-events: none;
  }
  .project-card:hover::after { opacity: 1; }
  .project-card:hover { transform: translateY(-5px); box-shadow: var(--shadow); }
  .project-top { display: flex; justify-content: space-between; align-items: flex-start; gap: 1rem; }
  .project-icon {
    width: 40px;
    height: 40px;
    border-radius: 8px;
    border: 1px solid var(--line);
    display: grid;
    place-items: center;
    background: var(--paper-soft);
  }
  .project-title-row { display: flex; align-items: center; gap: 0.6rem; flex-wrap: wrap; }
  .project-subtitle { margin: 0.2rem 0 0.3rem; color: var(--ink-soft); font-size: 0.86rem; font-weight: 700; }
  .live-badge {
    display: inline-flex;
    align-items: center;
    border: 1px solid var(--line-strong);
    color: var(--ink-soft);
    background: transparent;
    border-radius: 3px;
    padding: 0.2rem 0.5rem;
    font-size: 0.68rem;
    font-weight: 800;
    letter-spacing: 0.04em;
    text-transform: uppercase;
  }
  .stack { color: var(--muted); font-size: 0.8rem; font-weight: 800; line-height: 1.5; }
  .project-card ul { font-size: 0.9rem; }
  .project-link { margin-top: auto; display: inline-flex; align-items: center; gap: 0.4rem; font-weight: 800; font-size: 0.86rem; }

  .workflow-panel {
    display: grid;
    grid-template-columns: 0.9fr 1.1fr;
    gap: 1.2rem;
    align-items: stretch;
  }
  .workflow-copy, .flow-diagram {
    border: 1px solid var(--line);
    border-radius: 8px;
    background: rgba(255, 255, 255, 0.7);
    padding: 1.35rem;
  }
  .workflow-copy h3 { margin: 0 0 0.8rem; font-size: 1.5rem; }
  .workflow-copy p { margin: 0; color: var(--ink-soft); line-height: 1.75; }
  .flow-diagram { position: relative; display: grid; gap: 0.9rem; }
  .flow-diagram::before {
    content: '';
    position: absolute;
    top: 1.35rem;
    bottom: 1.35rem;
    left: calc(1.35rem + 22px);
    width: 2px;
    background: repeating-linear-gradient(
      to bottom,
      var(--ink) 0,
      var(--ink) 6px,
      transparent 6px,
      transparent 12px
    );
    background-size: 2px 24px;
    animation: flowLine 1.4s linear infinite;
    opacity: 0.5;
  }
  .flow-step {
    position: relative;
    z-index: 1;
    display: grid;
    grid-template-columns: 44px 1fr 28px;
    gap: 0.9rem;
    align-items: center;
    border: 1px solid var(--line);
    border-radius: 8px;
    padding: 0.9rem;
    background: var(--paper);
    overflow: hidden;
  }
  .flow-step::before {
    content: '';
    position: absolute;
    inset: 0 auto 0 0;
    width: 4px;
    background: var(--accent);
  }
  .flow-step:nth-child(1) { --accent: var(--sage); }
  .flow-step:nth-child(2) { --accent: var(--steel); }
  .flow-step:nth-child(3) { --accent: var(--clay); }
  .flow-step:nth-child(4) { --accent: var(--accent-strong); }
  .flow-icon {
    width: 38px;
    height: 38px;
    border: 1px solid var(--line);
    border-radius: 50%;
    display: grid;
    place-items: center;
    background: var(--paper-soft);
  }
  .flow-step b { display: block; margin-bottom: 0.24rem; }
  .flow-step span { color: var(--muted); font-size: 0.82rem; line-height: 1.4; font-weight: 700; }
  .flow-step .chev { animation: nudge 1.6s ease-in-out infinite; }

  .two-column { display: grid; grid-template-columns: 1fr 1fr; gap: 1.2rem; }
  .list-panel {
    border: 1px solid var(--line);
    border-radius: 8px;
    background: rgba(255, 255, 255, 0.7);
    overflow: hidden;
  }
  .list-item {
    display: flex;
    justify-content: space-between;
    gap: 1rem;
    padding: 1rem 1.1rem;
    border-bottom: 1px solid var(--line);
  }
  .list-item:last-child { border-bottom: 0; }
  .list-item b { font-size: 0.94rem; }
  .list-item span { color: var(--muted); font-size: 0.8rem; font-weight: 800; white-space: nowrap; }

  .contact-card {
    display: grid;
    grid-template-columns: minmax(0, 1fr) auto;
    gap: 2rem;
    align-items: center;
    border: 1px solid var(--line-strong);
    border-radius: 8px;
    background: var(--ink);
    color: var(--paper);
    padding: clamp(1.5rem, 5vw, 3rem);
    box-shadow: var(--shadow);
  }
  .contact-card h2 {
    margin: 0 0 0.75rem;
    font-size: clamp(2.1rem, 5vw, 4.2rem);
    line-height: 0.95;
    letter-spacing: 0;
  }
  .contact-card h2 em { font-family: var(--display); font-style: normal; font-weight: 700; color: #7fa373; }
  .contact-card p { margin: 0; max-width: 600px; color: rgba(255, 255, 255, 0.72); line-height: 1.7; }
  .contact-actions { justify-content: flex-end; }
  .contact-card .btn { background: transparent; color: var(--paper); border-color: rgba(255,253,248,0.28); }
  .contact-card .btn.dark { background: var(--paper); color: var(--ink); border-color: var(--paper); }
  .footer {
    display: flex;
    justify-content: space-between;
    gap: 1rem;
    max-width: 1240px;
    margin: 0 auto;
    padding: 1.4rem clamp(1.25rem, 4vw, 4rem) 2rem;
    color: var(--muted);
    font-size: 0.82rem;
    font-weight: 800;
  }

  .reveal {
    opacity: 0;
    transform: translateY(18px);
    transition: opacity 0.7s ease, transform 0.7s ease;
  }
  .reveal.in { opacity: 1; transform: translateY(0); }

  .reveal .projects-grid > *,
  .reveal .skills-grid > *,
  .reveal .timeline > *,
  .reveal .list-panel > * {
    opacity: 0;
    transform: translateY(16px);
    transition: opacity 0.6s ease, transform 0.6s ease;
  }
  .reveal.in .projects-grid > *,
  .reveal.in .skills-grid > *,
  .reveal.in .timeline > *,
  .reveal.in .list-panel > * {
    opacity: 1;
    transform: translateY(0);
  }
  .reveal.in .projects-grid > *:nth-child(1) { transition-delay: 0.05s; }
  .reveal.in .projects-grid > *:nth-child(2) { transition-delay: 0.15s; }
  .reveal.in .projects-grid > *:nth-child(3) { transition-delay: 0.25s; }
  .reveal.in .skills-grid > *:nth-child(1) { transition-delay: 0.05s; }
  .reveal.in .skills-grid > *:nth-child(2) { transition-delay: 0.13s; }
  .reveal.in .skills-grid > *:nth-child(3) { transition-delay: 0.21s; }
  .reveal.in .skills-grid > *:nth-child(4) { transition-delay: 0.29s; }
  .reveal.in .skills-grid > *:nth-child(5) { transition-delay: 0.37s; }
  .reveal.in .skills-grid > *:nth-child(6) { transition-delay: 0.45s; }
  .reveal.in .timeline > *:nth-child(1) { transition-delay: 0.05s; }
  .reveal.in .timeline > *:nth-child(2) { transition-delay: 0.15s; }
  .reveal.in .timeline > *:nth-child(3) { transition-delay: 0.25s; }
  .reveal.in .timeline > *:nth-child(4) { transition-delay: 0.35s; }

  .skill-heading svg { transition: transform 0.35s ease; }
  .skill-group:hover .skill-heading svg { transform: rotate(-12deg) scale(1.12); }

  .fact b { transition: color 0.3s ease; }

  @keyframes slowSpin { to { transform: rotate(360deg); } }
  @keyframes floatOne {
    0%, 100% { transform: translateY(0); }
    50% { transform: translateY(-14px); }
  }
  @keyframes pulseDot {
    0%, 100% { box-shadow: 0 0 0 8px rgba(13,13,13,0.08); }
    50% { box-shadow: 0 0 0 14px rgba(13,13,13,0.03); }
  }
  @keyframes scanLine {
    0% { transform: translateX(-105%); }
    50% { transform: translateX(85%); }
    100% { transform: translateX(230%); }
  }
  @keyframes nudge {
    0%, 100% { transform: translateX(0); }
    50% { transform: translateX(5px); }
  }
  @keyframes flowLine {
    to { background-position: 0 24px; }
  }

  @media (max-width: 980px) {
    .about-grid, .workflow-panel, .contact-card { grid-template-columns: 1fr; }
    .skills-grid, .projects-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
    .contact-actions { justify-content: flex-start; }
  }
  @media (max-width: 740px) {
    .nav-links { display: none; }
    .hero { padding-top: 3rem; }
    .hero h1 { font-size: clamp(3rem, 17vw, 4.2rem); }
    .quick-facts, .skills-grid, .projects-grid, .two-column { grid-template-columns: 1fr; }
    .fact, .fact:nth-child(even), .fact:nth-last-child(-n + 2) { border-right: 0; border-bottom: 1px solid var(--line); }
    .fact:last-child { border-bottom: 0; }
    .timeline-row { grid-template-columns: 1fr; gap: 0.85rem; }
    .list-item, .footer { flex-direction: column; }
  }

  .index-rail {
    position: fixed;
    left: clamp(0.75rem, 2vw, 1.75rem);
    top: 50%;
    transform: translateY(-50%);
    z-index: 40;
    display: flex;
    flex-direction: column;
    gap: 0;
    border-left: 1px solid var(--line);
    padding-left: 0.9rem;
  }
  .index-mark {
    display: flex;
    align-items: baseline;
    gap: 0.5rem;
    background: none;
    border: none;
    cursor: pointer;
    padding: 0.42rem 0;
    text-align: left;
  }
  .index-num {
    font-family: var(--mono);
    font-size: 0.68rem;
    color: var(--faint);
    transition: color 0.25s;
  }
  .index-name {
    font-family: var(--mono);
    font-size: 0.68rem;
    color: transparent;
    max-width: 0;
    overflow: hidden;
    white-space: nowrap;
    text-transform: uppercase;
    letter-spacing: 0.05em;
    transition: max-width 0.3s ease, color 0.25s;
  }
  .index-mark:hover .index-name { color: var(--muted); max-width: 90px; }
  .index-mark.is-active .index-num { color: var(--accent-strong); font-weight: 700; }
  .index-mark.is-active .index-name { color: var(--accent-strong); max-width: 90px; }
  @media (max-width: 1180px) {
    .index-rail { display: none; }
  }

  .menu-toggle {
    display: none;
    flex-direction: column;
    justify-content: center;
    gap: 5px;
    width: 34px;
    height: 34px;
    border: 1px solid var(--line-strong);
    border-radius: 3px;
    background: var(--paper);
    cursor: pointer;
    padding: 0;
  }
  .menu-toggle span {
    display: block;
    width: 16px;
    height: 2px;
    margin: 0 auto;
    background: var(--ink);
    transition: transform 0.25s ease, opacity 0.25s ease;
  }
  .menu-toggle.is-open span:nth-child(1) { transform: translateY(7px) rotate(45deg); }
  .menu-toggle.is-open span:nth-child(2) { opacity: 0; }
  .menu-toggle.is-open span:nth-child(3) { transform: translateY(-7px) rotate(-45deg); }

  .mobile-menu { display: none; }

  @media (max-width: 740px) {
    .menu-toggle { display: flex; }
    .resume-chip { display: none; }
    .mobile-menu {
      display: flex;
      flex-direction: column;
      position: fixed;
      inset: 0;
      top: 64px;
      background: var(--page);
      z-index: 45;
      padding: 1.5rem clamp(1.25rem, 6vw, 2rem);
      transform: translateY(-12px);
      opacity: 0;
      pointer-events: none;
      transition: opacity 0.25s ease, transform 0.25s ease;
      overflow-y: auto;
    }
    .mobile-menu.is-open { opacity: 1; transform: translateY(0); pointer-events: auto; }
    .mobile-menu button {
      display: flex;
      align-items: baseline;
      gap: 0.75rem;
      border: none;
      border-bottom: 1px solid var(--line);
      background: none;
      text-align: left;
      padding: 1.1rem 0;
      font-family: var(--display);
      font-size: 1.6rem;
      color: var(--ink);
      text-transform: capitalize;
      cursor: pointer;
      opacity: 0;
      transform: translateX(-10px);
      transition: opacity 0.35s ease, transform 0.35s ease;
    }
    .mobile-menu.is-open button { opacity: 1; transform: translateX(0); }
    .mobile-menu-num { font-family: var(--mono); font-size: 0.8rem; color: var(--accent-strong); }
    .mobile-menu-resume {
      margin-top: 1.5rem;
      display: inline-flex;
      align-items: center;
      gap: 0.5rem;
      align-self: flex-start;
      border: 1px solid var(--line-strong);
      border-radius: 3px;
      padding: 0.75rem 1.1rem;
      font-weight: 700;
      color: var(--ink);
    }
  }

  .marquee {
    overflow: hidden;
    border-top: 1px solid var(--line);
    border-bottom: 1px solid var(--line);
    padding: 1rem 0;
    background: var(--paper-soft);
  }
  .marquee-track { display: flex; width: max-content; animation: marqueeScroll 26s linear infinite; }
  .marquee-set { display: flex; flex-shrink: 0; }
  .marquee-set span {
    display: inline-flex;
    align-items: center;
    gap: 0.6rem;
    font-family: var(--mono);
    font-size: 0.85rem;
    color: var(--muted);
    padding: 0 1.1rem;
    white-space: nowrap;
  }
  .marquee-dot { color: var(--accent-strong); }
  @keyframes marqueeScroll {
    from { transform: translateX(0); }
    to { transform: translateX(-50%); }
  }
  @media (prefers-reduced-motion: reduce) {
    .marquee-track { animation: none; }
  }
`;

const IconMap = {
  ai: BrainCircuit,
  code: Code2,
  data: Database,
  cloud: Cloud,
  flow: Workflow,
  network: Network,
  work: BriefcaseBusiness,
};

const SectionHead = ({ number, title, accent }) => (
  <div className="section-head">
    <span className="section-index">{number}</span>
    <h2 className="section-title">
      {title} <em>{accent}</em>
    </h2>
    <div className="section-line" />
  </div>
);


const Reveal = ({ children, delay = 0 }) => {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setVisible(true);
      },
      { threshold: 0.08 }
    );
    const node = ref.current;
    if (node) observer.observe(node);
    return () => {
      if (node) observer.unobserve(node);
    };
  }, []);

  return (
    <div ref={ref} className={`reveal ${visible ? 'in' : ''}`} style={{ transitionDelay: `${delay}ms` }}>
      {children}
    </div>
  );
};

const skillGroups = [
  {
    title: 'AI / GenAI',
    icon: 'ai',
    items: ['LangChain', 'LangGraph', 'RAG', 'FAISS', 'ChromaDB', 'LLM Apps', 'Agentic AI'],
  },
  {
    title: 'Programming',
    icon: 'code',
    items: ['Python', 'Java', 'JavaScript', 'SQL', 'C', 'REST APIs'],
  },
  {
    title: 'Web & Apps',
    icon: 'network',
    items: ['React.js', 'React Native', 'Node.js', 'Express.js', 'HTML5', 'CSS3', 'FastAPI'],
  },
  {
    title: 'Data & Cloud',
    icon: 'data',
    items: ['Pandas', 'NumPy', 'Scikit-learn', 'EDA', 'ETL', 'AWS', 'Firebase', 'Linux', 'Jupyter'],
  },
];

const experience = [
  {
    period: 'June 2026 to Present',
    place: 'TheSHFTApp LLC, Remote',
    title: 'Research Intern',
    subtitle: 'Product research, QA, and workflow analysis',
    points: [
      'Analyze platform features, user journeys, and workflows to identify usability gaps and convert them into structured product recommendations.',
      'Run hands on feature testing and QA feedback loops with engineering and design to prioritize fixes and refine user experience.',
      'Present research insights and usability observations to cross functional stakeholders, directly informing product refinement decisions.',
    ],
  },
  {
    period: 'August 2025 to December 2025',
    place: 'Google, Remote',
    title: 'Google Student Ambassador',
    subtitle: 'Developer community and technical workshops',
    points: [
      'Spearheaded 15+ technical workshops and community initiatives, driving engagement with 500+ students on Google technologies and developer programs.',
      'Mentored student builders across Google Cloud, Firebase, Android tooling, and AI/Gemini ecosystem experiments.',
    ],
  },
];

const projects = [
  {
    title: 'Docket',
    subtitle: 'AI Kitchen Management & POS System',
    stack: 'Node.js, AWS Bedrock, Firebase, React Native',
    icon: 'cloud',
    live: true,
    points: [
      'A self built freelance product, live in production and actively used by real kitchen clients today, not a demo or prototype.',
      'Engineered a production data processing pipeline that automates extraction and transformation from 100+ vendor emails daily.',
      'Architected ingestion, validation, storage, and retrieval workflows that reduced manual entry and streamlined day to day kitchen operations.',
    ],
  },
  {
    title: 'ResearchMind AI',
    stack: 'Python, LangGraph, FastAPI, SQLite, Streamlit',
    icon: 'flow',
    points: [
      'Built a multi agent data analysis platform that autonomously collects, processes, and synthesizes structured and unstructured information.',
      'Designed automated data pipelines, SQLite workflows, and evaluation mechanisms to validate agent output.',
    ],
  },
  {
    title: 'Multi PDF Research Assistant',
    stack: 'Python, LangChain, FAISS, ChromaDB, Streamlit',
    icon: 'ai',
    points: [
      'Built a document analytics platform for semantic search and information retrieval across multiple datasets using vector stores.',
      'Implemented preprocessing, embedding generation, and similarity search retrieval pipelines in Python and Pandas.',
    ],
  },
];

const education = [
  {
    title: 'Bachelor of Computer Applications, Computer Science',
    school: 'MIT World Peace University',
    meta: 'Pune, Maharashtra, Aug 2023 to Aug 2026',
    detail:
      'VP & Cofounder, Unsupervised Learners Club: built a 100+ member community, ran 15+ workshops, and increased project participation. Coursework includes DSA, DBMS, Data Analytics, and Machine Learning.',
  },
  {
    title: 'Higher Secondary Education, Computer Science',
    school: 'Maharashtra Institute of Technology',
    meta: 'Pune, Maharashtra, 2021 to 2023',
    detail: 'Computer Science foundation before moving into applied AI, full stack systems, and data workflows.',
  },
];

const competitions = [
  ['Google Gemini 3 Hackathon', 'Devpost', '2026'],
  ['TechXelerate', 'BITS Goa', '2025'],
  ['Smart India Hackathon', 'National Level', '2025'],
  ['HackMitWpu', 'Pune', '2024'],
];

const certifications = [
  ['Software Engineering Job Simulation', 'Goldman Sachs'],
  ['Data Visualization', 'IBM'],
  ['Full Stack Development', 'Udemy'],
  ['Python Programming', 'Certification'],
  ['Critical Thinking & Problem Solving', 'RIT'],
  ['Claude Code in Action', 'Anthropic'],
];

const flowSteps = [
  ['Ingest', 'Emails, PDFs, user flows, and product signals', Database],
  ['Reason', 'Agents classify, retrieve, and evaluate context', BrainCircuit],
  ['Build', 'APIs, dashboards, QA loops, and ETL pipelines', Code2],
  ['Ship', 'Production workflows with measurable user impact', Sparkles],
];

function App() {
  const [scrolled, setScrolled] = useState(false);
  const [copied, setCopied] = useState(false);
  const [active, setActive] = useState('about');
  const [puneTime, setPuneTime] = useState('');
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  useEffect(() => {
    const tick = () => {
      setPuneTime(
        new Intl.DateTimeFormat('en-IN', {
          timeZone: 'Asia/Kolkata',
          hour: '2-digit',
          minute: '2-digit',
        }).format(new Date())
      );
    };
    tick();
    const id = setInterval(tick, 30000);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const ids = ['about', 'skills', 'experience', 'workflow', 'projects', 'education', 'community', 'contact'];
    const sections = ids.map((id) => document.getElementById(id)).filter(Boolean);
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: '-45% 0px -50% 0px', threshold: 0 }
    );
    sections.forEach((s) => observer.observe(s));
    return () => sections.forEach((s) => observer.unobserve(s));
  }, []);

  const go = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    setMenuOpen(false);
  };

  const magnetic = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left - rect.width / 2) * 0.25;
    const y = (e.clientY - rect.top - rect.height / 2) * 0.35;
    e.currentTarget.style.transform = `translate(${x}px, ${y}px)`;
  };
  const resetMagnetic = (e) => {
    e.currentTarget.style.transform = '';
  };

  const copyEmail = async () => {
    await navigator.clipboard.writeText('sarthakthakur2045@gmail.com');
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <div className="app-shell">
      <style>{styles}</style>
      
      <nav className={`nav ${scrolled ? 'scrolled' : ''}`}>
        <a className="brand" href="#top" aria-label="Sarthak Thakur home">
          <span className="brand-mark">ST</span>
          <span>Sarthak Thakur</span>
        </a>
        <div className="nav-links" aria-label="Primary navigation">
          {['about', 'skills', 'experience', 'projects', 'contact'].map((item) => (
            <button key={item} type="button" onClick={() => go(item)}>
              {item}
            </button>
          ))}
        </div>
        <a className="resume-chip" href="/resume.pdf" download>
          <Download size={16} /> Resume
        </a>
        <button
          type="button"
          className={`menu-toggle ${menuOpen ? 'is-open' : ''}`}
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((v) => !v)}
        >
          <span />
          <span />
          <span />
        </button>
      </nav>

      <div className={`mobile-menu ${menuOpen ? 'is-open' : ''}`}>
        {['about', 'skills', 'experience', 'workflow', 'projects', 'education', 'community', 'contact'].map(
          (item, i) => (
            <button
              key={item}
              type="button"
              style={{ transitionDelay: menuOpen ? `${i * 0.04 + 0.05}s` : '0s' }}
              onClick={() => go(item)}
            >
              <span className="mobile-menu-num">{String(i + 1).padStart(2, '0')}</span>
              {item}
            </button>
          )
        )}
        <a className="mobile-menu-resume" href="/resume.pdf" download>
          <Download size={16} /> Download resume
        </a>
      </div>

      <div className="index-rail" aria-label="Section index">
        {[
          ['01', 'about'],
          ['02', 'skills'],
          ['03', 'experience'],
          ['04', 'workflow'],
          ['05', 'projects'],
          ['06', 'education'],
          ['07', 'community'],
          ['08', 'contact'],
        ].map(([num, id]) => (
          <button
            key={id}
            type="button"
            className={`index-mark ${active === id ? 'is-active' : ''}`}
            onClick={() => go(id)}
            aria-label={`Jump to ${id}`}
          >
            <span className="index-num">{num}</span>
            <span className="index-name">{id}</span>
          </button>
        ))}
      </div>

      <main id="top">
        <section className="hero">
          <Reveal>
            <div className="eyebrow">AI / GenAI Engineer, Full Stack Developer</div>
            <h1>
              <span className="hero-line-wrap"><span>Sarthak</span></span>
              <span className="hero-line-wrap"><span>Thakur</span></span>
            </h1>
            <p className="hero-copy">
              I build AI systems and web apps, mostly RAG pipelines, agentic tools, and product interfaces. I like
              taking something messy and actually getting it to work for real users, not just in a demo.
            </p>
            <div className="hero-actions">
              <button className="btn dark" type="button" onClick={() => go('projects')} onMouseMove={magnetic} onMouseLeave={resetMagnetic}>
                See my work
              </button>
              <button className="btn subtle" type="button" onClick={() => go('contact')} onMouseMove={magnetic} onMouseLeave={resetMagnetic}>
                Get in touch
              </button>
            </div>
          </Reveal>
        </section>

        <div className="marquee" aria-hidden="true">
          <div className="marquee-track">
            {[...Array(2)].map((_, i) => (
              <div className="marquee-set" key={i}>
                {['LangChain', 'LangGraph', 'RAG', 'FastAPI', 'React', 'Node.js', 'AWS Bedrock', 'Python', 'Agentic AI', 'FAISS'].map(
                  (word) => (
                    <span key={word}>
                      {word} <span className="marquee-dot">&middot;</span>
                    </span>
                  )
                )}
              </div>
            ))}
          </div>
        </div>

        <section id="about" className="section">
          <Reveal>
            <SectionHead number="01" title="About" accent="me" />
            <div className="about-grid">
              <p className="lede">
                I'm a BCA graduate from MIT-WPU focused on Applied AI Engineering, Agentic AI, RAG systems, data
                analytics, and full stack development. My work spans product research at TheSHFTApp LLC, <em>Docket</em>
                a freelance AI kitchen management product I built that's live in production for real clients,
                local multi agent research systems, and developer community leadership through Google.
              </p>
              <div className="quick-facts">
                <div className="fact">
                  <b>15+</b>
                  <span>technical workshops and community initiatives led</span>
                </div>
                <div className="fact">
                  <b>3</b>
                  <span>AI systems shipped across production, research, and document analytics</span>
                </div>
                <div className="fact">
                  <b>100+</b>
                  <span>member AI club community cofounded at MIT WPU</span>
                </div>
                <div className="fact">
                  <b>Pune</b>
                  <span>based, open to roles, freelance builds, and collaborations</span>
                </div>
              </div>
            </div>
          </Reveal>
        </section>

        <section id="skills" className="section">
          <Reveal>
            <SectionHead number="02" title="Skill" accent="map" />
            <div className="skills-grid">
              {skillGroups.map((group) => {
                const Icon = IconMap[group.icon];
                return (
                  <div className="skill-group" key={group.title}>
                    <div className="skill-heading">
                      <Icon size={18} /> {group.title}
                    </div>
                    <div className="skill-tags">
                      {group.items.map((item) => (
                        <span className="tag" key={item}>
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          </Reveal>
        </section>

        <section id="experience" className="section">
          <Reveal>
            <SectionHead number="03" title="Experience" accent="timeline" />
            <div className="timeline">
              {experience.map((role) => (
                <article className="timeline-row" key={role.title}>
                  <div className="time">
                    {role.period}
                    <span>{role.place}</span>
                  </div>
                  <div>
                    <h3>{role.title}</h3>
                    <p className="role-sub">{role.subtitle}</p>
                    <ul>
                      {role.points.map((point) => (
                        <li key={point}>{point}</li>
                      ))}
                    </ul>
                  </div>
                </article>
              ))}
            </div>
          </Reveal>
        </section>

        <section id="workflow" className="section">
          <Reveal>
            <SectionHead number="04" title="Working" accent="flow" />
            <div className="workflow-panel">
              <div className="workflow-copy">
                <h3>How my projects usually move from signal to shipped system.</h3>
                <p>
                  The pattern across my resume is practical: understand the workflow, turn the data into a reliable
                  pipeline, add AI where it improves decision speed, then test the user experience until the system is
                  useful in the real world.
                </p>
              </div>
              <div className="flow-diagram">
                {flowSteps.map(([title, body, Icon]) => (
                  <div className="flow-step" key={title}>
                    <div className="flow-icon">
                      <Icon size={18} />
                    </div>
                    <div>
                      <b>{title}</b>
                      <span>{body}</span>
                    </div>
                    <ChevronRight className="chev" size={20} />
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </section>

        <section id="projects" className="section">
          <Reveal>
            <SectionHead number="05" title="Selected" accent="projects" />
            <div className="projects-grid">
              {projects.map((project) => {
                const Icon = IconMap[project.icon];
                return (
                  <article
                    className="project-card"
                    key={project.title}
                    onMouseMove={(e) => {
                      const rect = e.currentTarget.getBoundingClientRect();
                      e.currentTarget.style.setProperty('--mx', `${e.clientX - rect.left}px`);
                      e.currentTarget.style.setProperty('--my', `${e.clientY - rect.top}px`);
                    }}
                  >
                    <div className="project-top">
                      <div>
                        <div className="project-title-row">
                          <h3>{project.title}</h3>
                          {project.live && <span className="live-badge">Live</span>}
                        </div>
                        {project.subtitle && <p className="project-subtitle">{project.subtitle}</p>}
                        <p className="stack">{project.stack}</p>
                      </div>
                      <div className="project-icon">
                        <Icon size={19} />
                      </div>
                    </div>
                    <ul>
                      {project.points.map((point) => (
                        <li key={point}>{point}</li>
                      ))}
                    </ul>
                    <a className="project-link" href="https://github.com/Sarthak2045" target="_blank" rel="noreferrer">
                      GitHub <ArrowUpRight size={16} />
                    </a>
                  </article>
                );
              })}
            </div>
          </Reveal>
        </section>

        <section id="education" className="section">
          <Reveal>
            <SectionHead number="06" title="Education" accent="and extras" />
            <div className="timeline">
              {education.map((item) => (
                <article className="timeline-row" key={item.title}>
                  <div className="time">
                    {item.school}
                    <span>{item.meta}</span>
                  </div>
                  <div>
                    <h3>{item.title}</h3>
                    <p className="role-sub">{item.detail}</p>
                  </div>
                </article>
              ))}
            </div>
          </Reveal>
        </section>

        <section id="community" className="section">
          <Reveal>
            <SectionHead number="07" title="Community" accent="signals" />
            <div className="two-column">
              <div className="list-panel">
                {competitions.map(([event, place, date]) => (
                  <div className="list-item" key={event}>
                    <b>{event}</b>
                    <span>
                      {place}, {date}
                    </span>
                  </div>
                ))}
              </div>
              <div className="list-panel">
                {certifications.map(([title, issuer]) => (
                  <div className="list-item" key={title}>
                    <b>{title}</b>
                    <span>{issuer}</span>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </section>

        <section id="contact" className="section">
          <Reveal>
            <div className="contact-card">
              <div>
                <h2>
                  Let&apos;s build <em>something useful.</em>
                </h2>
                <p>
                  Open to AI engineering roles, full stack builds, research/product internships, freelance systems, and
                  collaborations around practical GenAI products.
                </p>
              </div>
              <div className="contact-actions">
                <button className="btn dark" type="button" onClick={copyEmail} onMouseMove={magnetic} onMouseLeave={resetMagnetic}>
                  {copied ? <Check size={17} /> : <Copy size={17} />}
                  {copied ? 'Copied' : 'Email'}
                </button>
                <a className="btn" href="tel:+919175185122">
                  <Phone size={17} /> Call
                </a>
                <a className="btn" href="https://www.linkedin.com/in/sarthak-thakur/" target="_blank" rel="noreferrer">
                  <Linkedin size={17} /> LinkedIn
                </a>
                <a className="btn" href="https://github.com/Sarthak2045" target="_blank" rel="noreferrer">
                  <Github size={17} /> GitHub
                </a>
              </div>
            </div>
          </Reveal>
        </section>
      </main>

      <footer className="footer">
        <span>Sarthak Thakur, AI/GenAI Engineer, Full Stack Developer</span>
        <span>
          <MapPin size={14} style={{ verticalAlign: '-2px' }} /> Pune, Maharashtra, India &middot; {puneTime} local
        </span>
      </footer>
    </div>
  );
}

export default App;
