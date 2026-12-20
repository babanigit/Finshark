import { Link } from "react-router-dom";
import { MdShowChart } from "react-icons/md";
import "./Hero.css";

const Hero = () => (
  <section className="home-hero">
    <div className="page-wrap hero-grid">
      <div className="hero-copy">
        <span className="eyebrow">FINANCIAL RESEARCH</span>
        <h1>Objective financial insights without the noise.</h1>
        <p>Explore company profiles, financial statements, and dividends in one clear workspace.</p>
        <div className="hero-actions">
          <Link to="/search" className="primary-action">Get started</Link>
          <Link to="/register" className="secondary-action">Create an account</Link>
        </div>
      </div>
      <div className="hero-visual panel" aria-label="Illustration of a financial research dashboard">
        <div className="preview-top">
          <div className="preview-icon"><MdShowChart size={23} /></div>
          <div><div className="preview-title">Research overview</div><div className="preview-subtitle">Example dashboard</div></div>
        </div>
        <div className="preview-chart">
          <div className="preview-chart-label">Price trend</div>
          <svg viewBox="0 0 440 180" role="img" aria-label="Illustrative upward price trend" preserveAspectRatio="none">
            <defs><linearGradient id="hero-area" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#19a99f" stopOpacity=".3"/><stop offset="100%" stopColor="#19a99f" stopOpacity=".02"/></linearGradient></defs>
            {[30, 70, 110, 150].map(y => <line key={y} x1="0" x2="440" y1={y} y2={y} stroke="currentColor" opacity=".12" strokeDasharray="4 5"/>)}
            <path d="M0 145 L24 133 L45 140 L70 110 L92 116 L115 96 L137 103 L159 82 L181 94 L205 74 L227 81 L250 57 L271 68 L294 46 L317 54 L341 33 L364 42 L387 23 L410 31 L440 12 L440 180 L0 180 Z" fill="url(#hero-area)"/>
            <path d="M0 145 L24 133 L45 140 L70 110 L92 116 L115 96 L137 103 L159 82 L181 94 L205 74 L227 81 L250 57 L271 68 L294 46 L317 54 L341 33 L364 42 L387 23 L410 31 L440 12" fill="none" stroke="#19a99f" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </div>
        <div className="preview-features">
          <div><span>01</span> Company profile</div>
          <div><span>02</span> Financial statements</div>
          <div><span>03</span> Dividend history</div>
        </div>
      </div>
    </div>
  </section>
);
export default Hero;
