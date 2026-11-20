// src/components/Navbar.jsx
// The top navigation bar. It uses useState to open and close the mobile menu.

import { useState } from 'react';
import { siteInfo } from '../data/site.js';

const links = [
  { href: '#practice', label: 'Practice Areas' },
  { href: '#about', label: 'About' },
  { href: '#process', label: 'How It Works' },
  { href: '#contact', label: 'Contact' },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header>
      <nav className="container nav">
        <a href="#top" className="logo">{siteInfo.name}</a>

        <ul className={`nav-links ${open ? 'open' : ''}`}>
          {links.map((link) => (
            <li key={link.href}>
              <a href={link.href} onClick={() => setOpen(false)}>
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="nav-right">
          <a href="#contact" className="btn btn-gold btn-sm nav-cta">Book Consultation</a>
          <button
            className="menu-btn"
            onClick={() => setOpen(!open)}
            aria-label="Open menu"
            aria-expanded={open}
          >
            &#9776;
          </button>
        </div>
      </nav>
    </header>
  );
}