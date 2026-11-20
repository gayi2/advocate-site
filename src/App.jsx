// src/App.jsx
// The whole page. Navbar, ContactForm, HeroArt and PhotoSlideshow are separate components.
// All text comes from src/data/site.js.

import Navbar from './components/Navbar.jsx';
import ContactForm from './components/ContactForm.jsx';
import HeroArt from './components/HeroArt.jsx';
import PhotoSlideshow from './components/PhotoSlideshow.jsx';
import SocialLinks from './components/SocialLinks.jsx';
import { siteInfo, stats, practiceAreas, aboutPoints, steps, gallery } from './data/site.js';

export default function App() {
  return (
    <>
      <Navbar />

      <main>
        {/* HERO */}
        <section className="hero" id="top">
          <div className="container hero-grid">
            <div className="hero-text">
              <p className="hero-name">{siteInfo.advocateName}</p>
              <p className="eyebrow">{siteInfo.tagline}</p>
              <h1>Clear legal guidance, handled with care and integrity.</h1>
              <p>
                Trusted representation in civil, criminal and property matters. Explain your
                situation and get an honest view of your options.
              </p>
              <div className="hero-actions">
                <a href="#contact" className="btn btn-gold">Contact</a>
                <a href="#practice" className="btn btn-outline">View Practice Areas</a>
              </div>
            </div>

            <div className="hero-visual">
                 <img src="/hero.jpeg" alt="Advocate Name at the court" className="hero-photo" />
            </div>
          </div>
        </section>

        {/* STATS */}
        <div className="stats">
          <div className="container stats-grid">
            {stats.map((s) => (
              <div className="stat" key={s.label}>
                <strong>{s.value}</strong>
                <span>{s.label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* PRACTICE AREAS */}
        <section id="practice">
          <div className="container">
            <p className="eyebrow">Practice Areas</p>
            <h2 className="section-title">How I can help</h2>
            <div className="cards">
              {practiceAreas.map((area, i) => (
                <div className="card" key={area.title}>
                  <div className="num">{String(i + 1).padStart(2, '0')}</div>
                  <h3>{area.title}</h3>
                  <p>{area.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ABOUT */}
        <section id="about" className="about">
          <div className="container about-grid">
            <div className="about-photo">
              <img src="/advocate.png" alt="Advocate Name" />
            </div>
            <div>
              <p className="eyebrow">About the Advocate</p>
              <h2 className="section-title">Experience you can rely on</h2>
              <p className="lead">
                I am an advocate practising at District Court, Visakhapatnam, with 23 + years of experience
                in civil and commercial matters. My work includes contract drafting, arbitration, DRT matters, commercial court cases and revenue matters.
                I explain each matter clearly before you decide anything,
                discuss fees at the start, and keep you updated at every stage.
              </p>
              <ul>
                {aboutPoints.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
              <a href="#contact" className="btn btn-gold">Contact</a>
            </div>
          </div>
        </section>

        {/* PHOTO SLIDESHOW */}
        <section id="gallery" className="gallery">
          <div className="container">
            <p className="eyebrow">Our Office</p>
            <h2 className="section-title">A glimpse of the practice</h2>
            <PhotoSlideshow slides={gallery} interval={5000} />
          </div>
        </section>

        {/* PROCESS */}
        <section id="process">
          <div className="container">
            <p className="eyebrow">How It Works</p>
            <h2 className="section-title">A simple, transparent process</h2>
            <div className="steps">
              {steps.map((step) => (
                <div className="step" key={step.title}>
                  <h3>{step.title}</h3>
                  <p>{step.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CONTACT */}
        <section id="contact" className="contact">
          <div className="container contact-grid">
            <div className="contact-info">
              <p className="eyebrow">Contact</p>
              <h2 className="section-title">Send a message</h2>
              <p className="lead">
                Leave your name, number and a short message. We will call you back as soon as possible.
              </p>
              <p className="contact-line"><strong>Phone:</strong> {siteInfo.phoneDisplay}</p>
              <p><strong>Office:</strong> {siteInfo.office}</p>
              <p><strong>Hours:</strong> {siteInfo.hours}</p>
              <a
                href={`https://wa.me/${siteInfo.whatsappNumber}`}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-gold btn-sm"
              >
                Chat on WhatsApp
              </a>
              <SocialLinks />
            </div>

            <ContactForm />
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer>
        <div className="container">
          <div>
            <div className="footer-name">{siteInfo.name}</div>
            <p className="disclaimer">
              The information on this website is general in nature and is not legal advice.
              Contacting this office does not create an advocate-client relationship.
            </p>
          </div>
          <div>&copy; {new Date().getFullYear()} {siteInfo.name}. All rights reserved.</div>
        </div>
      </footer>
    </>
  );
}