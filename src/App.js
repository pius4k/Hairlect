// src/App.jsx
import React, { useState, useEffect } from 'react';
import {
  Scissors,
  Star,
  MapPin,
  AlertCircle,
  ExternalLink,
  ChevronDown,
  Sparkles,
  Phone,
} from 'lucide-react';

import logoImg from './logo.png';
import heroImg from './hero.jpg';
import founderImg from './founder.jpg';

import './App.css';

function App() {
  const [scrolled, setScrolled] = useState(false);
  const [activeTab, setActiveTab] = useState('installations');

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const installations = [
    { name: "Frontal Installation", price: "₦35,000", badge: "CUstomers Favorite" },
    { name: "5x5 Frontal Installation", price: "₦30,000", badge: "Most Popular" },
    { name: "Frontal Ponytail", price: "₦40,000", badge: "Trending" },
    { name: "Short Bob Installation", price: "₦25,000" },
    { name: "Home Service (Lekki)", price: "₦75,000", badge: "Premium" },
  ];

  const revamps = [
    { name: "Long Bone Straight", price: "₦20,000", badge:"Trending" },
    { name: "Short Bone Straight", price: "₦14,000", badge:"Trending" },
    { name: "Long Bouncy", price: "₦25,000" },
    { name: "Short Bouncy", price: "₦19,000" },
    { name: "Heatless Curls", price: "₦30,000", badge: "Trending" },
    { name: "Long Pixie", price: "₦25,000" },
    { name: "Short Pixie", price: "₦19,000", badge: "Trending" },
    { name: "Hair Treatment", price: "₦8,000" },
    { name: "Wigging", price: "₦20,000" },
  ];

  return (
    <div className="app-wrapper">

      {/* NAVIGATION */}
      <nav className={`navbar ${scrolled ? 'navbar--scrolled' : ''}`}>
        <img src={logoImg} alt="Logo" className="nav-logo" onError={(e) => e.target.style.display = 'none'} />
        <div className="brand-name">HAIRLECT</div>
        <a href="https://wa.me/234XXXXXXXXXX" className="btn-book" target="_blank" rel="noreferrer">
          <Phone size={14} /> Book Now
        </a>
      </nav>

      {/* HERO */}
      <header
        className="hero"
        style={{ backgroundImage: `linear-gradient(to bottom, rgba(0,0,0,0.55) 0%, rgba(0,0,0,0.85) 70%, #000 100%), url(${heroImg})` }}
      >
        <div className="hero-tag"><Sparkles size={12} /> Lekki's Finest</div>
        <h1 className="hero-title">
          Bold.<br />
          <span className="text-gradient">Flawless.</span><br />
          Installed.
        </h1>
        <p className="hero-sub">Premium lace installations & luxe hair revamping, crafted to perfection in the heart of Lekki.</p>
        <a href="#services" className="btn-hero">
          View Services <ChevronDown size={16} />
        </a>
        <div className="hero-stats">
          <div className="stat"><span className="stat-num">500+</span><span className="stat-label">Clients Served</span></div>
          <div className="stat-divider" />
          <div className="stat"><span className="stat-num">5★</span><span className="stat-label">Rated</span></div>
          <div className="stat-divider" />
          <div className="stat"><span className="stat-num">3+</span><span className="stat-label">Years Experience</span></div>
        </div>
      </header>

      {/* SERVICES */}
      <section className="section" id="services">
        <div className="section-label"><Scissors size={14} /> Services & Pricing</div>
        <h2 className="section-title">Signature <span className="text-gradient">Services</span></h2>
        <p className="section-sub">Every style crafted with care, whether it's a fresh installation or a silky revamp.</p>

        {/* TABS */}
        <div className="tabs">
          <button
            className={`tab-btn ${activeTab === 'installations' ? 'tab-btn--active' : ''}`}
            onClick={() => setActiveTab('installations')}
          >
            <Scissors size={15} /> Installations
          </button>
          <button
            className={`tab-btn ${activeTab === 'revamps' ? 'tab-btn--active' : ''}`}
            onClick={() => setActiveTab('revamps')}
          >
            <Star size={15} /> Revamping
          </button>
        </div>

        <div className="price-card">
          {(activeTab === 'installations' ? installations : revamps).map((item, i) => (
            <div className="price-row" key={i} style={{ animationDelay: `${i * 0.06}s` }}>
              <span className="price-name">
                {item.name}
                {item.badge && <span className="badge">{item.badge}</span>}
              </span>
              <span className="price-value">{item.price}</span>
            </div>
          ))}
          <div className="price-note">
            <AlertCircle size={13} /> ₦15,000 non-refundable deposit required for installations · 50% upfront for revamps
          </div>
        </div>
      </section>

      {/* ABOUT / FOUNDER */}
      <section className="section about-section" id="about">
        <div className="about-grid">
          <div className="about-img-wrap">
            <img
              src={founderImg}
              alt="Chioma Pius — Founder"
              className="about-img"
              onError={(e) => e.target.src = "https://via.placeholder.com/500x600/111/ec4899?text=Chioma"}
            />
            <div className="about-img-tag">Est. 2022 · Lekki, Lagos</div>
          </div>
          <div className="about-text">
            <div className="section-label"><Star size={14} /> Our Story</div>
            <h2 className="about-title">Meet <span className="text-gradient">Chioma Pius</span></h2>
            <p className="about-desc">
              LACEDBYHAIRLECT was born from one obsession, the perfect install. Founded by Chioma Pius,
              every appointment is a commitment to seamless finishes, hair that moves naturally, and
              styles that turn heads long after you leave the chair.
            </p>
            <p className="about-desc">
              Based in Lekki and trusted by hundreds of clients across Lagos, we don't just install hair...
              we craft confidence.
            </p>
            <a href="https://instagram.com/lacedbyhairlect" target="_blank" rel="noreferrer" className="insta-link">
              <ExternalLink size={16} /> @lacedbyhairlect
            </a>
          </div>
        </div>
      </section>

      {/* CTA BANNER */}
      <section className="cta-section">
        <div className="cta-inner">
          <h2 className="cta-title">Ready for your <span className="text-gradient">transformation?</span></h2>
          <p className="cta-sub">Book your slot today... spaces fill up fast.</p>
          <a href="https://wa.me/234XXXXXXXXXX" className="btn-book btn-book--large" target="_blank" rel="noreferrer">
            <Phone size={16} /> WhatsApp to Book
          </a>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="footer">
        <div className="footer-brand">HAIRLECT</div>
        <div className="footer-links">
          <a href="https://instagram.com/lacedbyhairlect" target="_blank" rel="noreferrer">Instagram</a>
          <span>·</span>
          <a href="https://wa.me/234XXXXXXXXXX" target="_blank" rel="noreferrer">WhatsApp</a>
        </div>
        <p className="footer-loc"><MapPin size={12} /> Lekki, Lagos, Nigeria</p>
        <p className="footer-copy">© {new Date().getFullYear()} LACEDBYHAIRLECT. All rights reserved.</p>
      </footer>

    </div>
  );
}

export default App;
