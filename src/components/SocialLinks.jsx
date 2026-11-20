// src/components/SocialLinks.jsx
// Clickable Instagram and LinkedIn icons. The web addresses come from src/data/site.js.
// If an address is left empty (''), its icon is hidden.

import { siteInfo } from '../data/site.js';

function InstagramIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <rect x="3" y="3" width="18" height="18" rx="5" fill="none" stroke="currentColor" strokeWidth="2" />
      <circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" strokeWidth="2" />
      <circle cx="17.5" cy="6.5" r="1.3" fill="currentColor" />
    </svg>
  );
}

function LinkedInIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <rect x="3" y="3" width="18" height="18" rx="3" fill="currentColor" />
      <text
        x="12"
        y="16.5"
        textAnchor="middle"
        fontFamily="Arial, sans-serif"
        fontWeight="bold"
        fontSize="10"
        fill="#0a1630"
      >
        in
      </text>
    </svg>
  );
}

const links = [
  { label: 'Instagram', url: siteInfo.instagramUrl, Icon: InstagramIcon },
  { label: 'LinkedIn', url: siteInfo.linkedinUrl, Icon: LinkedInIcon },
];

export default function SocialLinks() {
  const visible = links.filter((link) => link.url);
  if (visible.length === 0) return null;

  return (
    <div className="social-links">
      {visible.map(({ label, url, Icon }) => (
        <a
          key={label}
          href={url}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Visit our ${label} page`}
          className="social-icon"
        >
          <Icon />
        </a>
      ))}
    </div>
  );
}