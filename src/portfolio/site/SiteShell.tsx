// @ts-nocheck
import { useEffect, useState } from 'react';
import { Link } from '@tanstack/react-router';
import { useResumeUrl } from '../hooks/useResumeUrl';
import Effects from './Effects';

const NAV = [
  { n: '01', label: 'About', hash: 'about' },
  { n: '02', label: 'Skills', hash: 'skills' },
  { n: '03', label: 'Experience', hash: 'experience' },
  { n: '04', label: 'Work', hash: 'work' },
  { n: '05', label: 'Résumé', hash: 'resume' },
  { n: '06', label: 'Contact', hash: 'contact' },
];

export default function SiteShell({ children }) {
  const [open, setOpen] = useState(false);
  const { url: resumeUrl } = useResumeUrl();

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [open]);

  return (
    <div className="fr">
      <Effects />
      <header className="fr-nav"><div className="wrap">
        <Link to="/" className="fr-brand" onClick={() => setOpen(false)}>
          <span className="fr-brand__mark">DK</span>
          <span className="fr-brand__name">Dinesh Kumar</span>
        </Link>
        <nav className="fr-nav__links" aria-label="Main">
          {NAV.map((i) => (
            <Link key={i.hash} to="/" hash={i.hash} className="fr-nav__link">
              {i.label}
            </Link>
          ))}
          <Link to="/certifications" className="fr-nav__link">Certificates</Link>
        </nav>
        <div className="fr-nav__end">
          {resumeUrl && <a href={resumeUrl} target="_blank" rel="noreferrer" className="fr-nav__resume">Résumé</a>}
          <button className="fr-burger" aria-expanded={open} aria-label={open ? 'Close menu' : 'Open menu'} onClick={() => setOpen(!open)}>
            <span /><span />
          </button>
        </div>
      </div></header>

      <div className={`fr-sheet ${open ? 'is-open' : ''}`} aria-hidden={!open}>
        {NAV.map((i) => (
          <Link key={i.hash} to="/" hash={i.hash} className="fr-sheet__link" onClick={() => setOpen(false)} tabIndex={open ? 0 : -1}>
            {i.label}
          </Link>
        ))}
        <Link to="/certifications" className="fr-sheet__link" onClick={() => setOpen(false)} tabIndex={open ? 0 : -1}>Certificates</Link>
        {resumeUrl && <a href={resumeUrl} target="_blank" rel="noreferrer" className="fr-sheet__resume">Download résumé ↓</a>}
      </div>

      <main>{children}</main>

      <footer className="fr-foot"><div className="wrap">
        <span>© 2026 Dinesh Kumar</span>
        <span>Cybersecurity Engineer &amp; Consultant</span>
      </div></footer>
    </div>
  );
}
