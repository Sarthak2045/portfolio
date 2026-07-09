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
    max-width: 1240px;
    margin: 0 auto;
    min-height: calc(100vh - 72px);
    padding: clamp(4rem, 8vw, 7.5rem) clamp(1.25rem, 4vw, 4rem) 3rem;
    display: grid;
    grid-template-columns: minmax(0, 1.05fr) minmax(320px, 0.95fr);
    gap: clamp(2rem, 6vw, 5rem);
    align-items: center;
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
    font-size: clamp(4rem, 10vw, 8.8rem);
    line-height: 0.86;
    letter-spacing: 0;
  }
  .hero h1 span {
    display: block;
    font-family: var(--display);
    font-style: normal;
    font-weight: 700;
  }
  .hero h1 span.hero-sticker {
    display: inline-block;
    font-family: var(--sans);
    font-style: normal;
    font-weight: 800;
    font-size: 0.86rem;
    letter-spacing: 0;
    line-height: 1.4;
    color: var(--accent-strong);
    background: var(--accent-soft);
    border: 1px solid var(--accent-strong);
    border-radius: 3px;
    padding: 0.4rem 0.85rem;
    margin-top: 1rem;
    transform: rotate(-3deg);
    animation: stickerWiggle 5s ease-in-out infinite;
  }
  .eyebrow-icon { color: var(--accent-strong); }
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

  .signal-board {
    position: relative;
    min-height: 530px;
    padding: 1rem;
  }
  .signal-board::before,
  .signal-board::after {
    content: '';
    position: absolute;
    width: 22px;
    height: 22px;
    border-color: var(--line-strong);
    border-style: solid;
  }
  .signal-board::before { top: 0; left: 0; border-width: 2px 0 0 2px; }
  .signal-board::after { bottom: 0; right: 0; border-width: 0 2px 2px 0; }
  .signal-corner-tr, .signal-corner-bl {
    position: absolute;
    width: 22px;
    height: 22px;
    border-color: var(--line-strong);
    border-style: solid;
  }
  .signal-corner-tr { top: 0; right: 0; border-width: 2px 2px 0 0; }
  .signal-corner-bl { bottom: 0; left: 0; border-width: 0 0 2px 2px; }
  .metric-card, .node-card {
    position: absolute;
    background: var(--paper);
    border: 1px solid var(--line);
    box-shadow: var(--shadow);
    border-radius: 3px;
  }
  .metric-card {
    left: 8%;
    top: 6%;
    width: 190px;
    padding: 1.15rem;
    animation: floatOne 6s ease-in-out infinite;
  }
  .metric-card.alt {
    right: 3%;
    bottom: 10%;
    left: auto;
    top: auto;
    animation-delay: -2s;
  }
  .metric-number { font-size: 2.2rem; font-weight: 700; line-height: 1; font-family: var(--mono); letter-spacing: -0.02em; color: var(--accent-strong); }
  .metric-label { margin-top: 0.45rem; color: var(--muted); font-size: 0.78rem; line-height: 1.45; font-weight: 700; }
  .node-card {
    left: 50%;
    top: 50%;
    width: min(330px, 86%);
    transform: translate(-50%, -50%);
    padding: 1.35rem;
  }
  .node-top { display: flex; align-items: center; justify-content: space-between; gap: 1rem; margin-bottom: 1rem; }
  .node-title { font-size: 1rem; font-weight: 800; }
  .node-dot {
    width: 10px;
    height: 10px;
    border-radius: 50%;
    background: #111;
    box-shadow: 0 0 0 8px rgba(13, 13, 13, 0.08);
    animation: pulseDot 1.8s ease-in-out infinite;
  }
  .flow-mini { display: grid; gap: 0.62rem; }
  .flow-mini-row {
    display: grid;
    grid-template-columns: 30px 1fr auto;
    align-items: center;
    gap: 0.75rem;
    padding: 0.72rem;
    border: 1px solid var(--line);
    border-radius: 8px;
    background: rgba(244, 244, 243, 0.72);
  }
  .flow-mini-row svg { color: var(--ink); }
  .flow-mini-row span { font-size: 0.82rem; color: var(--muted); font-weight: 700; }
  .flow-mini-row b { font-size: 0.8rem; }
  .status-line {
    margin-top: 1rem;
    height: 7px;
    background: var(--paper-soft);
    border-radius: 3px;
    overflow: hidden;
  }
  .status-line::after {
    content: '';
    display: block;
    width: 45%;
    height: 100%;
    border-radius: inherit;
    background: var(--ink);
    animation: scanLine 2.8s ease-in-out infinite;
  }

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
  .section-line { grid-column: 1 / -1; height: 1px; background: var(--line); }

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
    gap: 0.4rem;
    border: 1px solid var(--accent-strong);
    color: var(--accent-strong);
    background: var(--accent-soft);
    border-radius: 3px;
    padding: 0.2rem 0.6rem 0.2rem 0.5rem;
    font-size: 0.68rem;
    font-weight: 800;
    letter-spacing: 0.04em;
    text-transform: uppercase;
  }
  .live-dot {
    width: 6px;
    height: 6px;
    border-radius: 50%;
    background: var(--accent-strong);
    animation: pulseDot 1.6s ease-in-out infinite;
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
  @keyframes stickerWiggle {
    0%, 100% { transform: rotate(-3deg); }
    50% { transform: rotate(2deg); }
  }

  @media (max-width: 980px) {
    .hero, .about-grid, .workflow-panel, .contact-card { grid-template-columns: 1fr; }
    .signal-board { min-height: 440px; }
    .skills-grid, .projects-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
    .contact-actions { justify-content: flex-start; }
  }
  @media (max-width: 740px) {
    .nav { align-items: flex-start; }
    .nav-links { display: none; }
    .hero { padding-top: 3rem; }
    .hero h1 { font-size: clamp(3.6rem, 17vw, 5.4rem); }
    .signal-board { min-height: 380px; padding: 0; }
    .metric-card { left: 0; top: 0; width: 158px; }
    .metric-card.alt { right: 0; bottom: 0; }
    .node-card { width: 88%; padding: 1rem; }
    .quick-facts, .skills-grid, .projects-grid, .two-column { grid-template-columns: 1fr; }
    .fact, .fact:nth-child(even), .fact:nth-last-child(-n + 2) { border-right: 0; border-bottom: 1px solid var(--line); }
    .fact:last-child { border-bottom: 0; }
    .timeline-row { grid-template-columns: 1fr; gap: 0.85rem; }
    .list-item, .footer { flex-direction: column; }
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

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const go = (id) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });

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
      </nav>

      <main id="top">
        <section className="hero">
          <Reveal>
            <div className="eyebrow">
              <Sparkles size={15} className="eyebrow-icon" /> AI/GenAI Engineer, Full Stack Developer, ML Engineer
            </div>
            <h1>
              Sarthak
              <span>Thakur</span>
              <span className="hero-sticker">currently shipping Docket ↗</span>
            </h1>
            <p className="hero-copy">
              I build <strong>agentic AI systems, RAG products, data pipelines, and full stack tools</strong> that turn messy
              workflows into clear, shippable software &mdash; then keep them running for real users.
            </p>
            <div className="hero-actions">
              <button className="btn dark" type="button" onClick={() => go('projects')}>
                View work <ArrowUpRight size={17} />
              </button>
              <button className="btn subtle" type="button" onClick={() => go('contact')}>
                Contact me <Mail size={17} />
              </button>
            </div>
          </Reveal>

          <Reveal delay={120}>
            <div className="signal-board" aria-label="Animated AI workflow summary">
              <div className="signal-corner-tr" />
              <div className="signal-corner-bl" />
              <div className="metric-card">
                <div className="metric-number">500+</div>
                <div className="metric-label">students reached through technical workshops</div>
              </div>
              <div className="node-card">
                <div className="node-top">
                  <div>
                    <div className="node-title">Current working loop</div>
                    <div className="metric-label">research, build, test, improve</div>
                  </div>
                  <span className="node-dot" />
                </div>
                <div className="flow-mini">
                  <div className="flow-mini-row">
                    <Workflow size={18} />
                    <span>Product workflows</span>
                    <b>QA</b>
                  </div>
                  <div className="flow-mini-row">
                    <BrainCircuit size={18} />
                    <span>Agentic AI systems</span>
                    <b>RAG</b>
                  </div>
                  <div className="flow-mini-row">
                    <Database size={18} />
                    <span>Data pipelines</span>
                    <b>ETL</b>
                  </div>
                </div>
                <div className="status-line" />
              </div>
              <div className="metric-card alt">
                <div className="metric-number">100+</div>
                <div className="metric-label">vendor emails processed daily in production AI workflow</div>
              </div>
            </div>
          </Reveal>
        </section>

        <section id="about" className="section">
          <Reveal>
            <SectionHead number="01" title="About" accent="me" />
            <div className="about-grid">
              <p className="lede">
                I'm a BCA graduate from MIT-WPU focused on Applied AI Engineering, Agentic AI, RAG systems, data
                analytics, and full stack development. My work spans product research at TheSHFTApp LLC, <em>Docket</em>
                &mdash; a freelance AI kitchen management product I built that's live in production for real clients,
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
                  <span>member AI club community co-founded at MIT-WPU</span>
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

        <section className="section">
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
                  <article className="project-card" key={project.title}>
                    <div className="project-top">
                      <div>
                        <div className="project-title-row">
                          <h3>{project.title}</h3>
                          {project.live && <span className="live-badge"><span className="live-dot" /> Live</span>}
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

        <section className="section">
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
                <button className="btn dark" type="button" onClick={copyEmail}>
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
          <MapPin size={14} style={{ verticalAlign: '-2px' }} /> Pune, Maharashtra, India
        </span>
      </footer>
    </div>
  );
}

export default App;
