// @ts-nocheck
import { useEffect, useState } from 'react';
import { useServerFn } from '@tanstack/react-start';
import { submitContact } from '@/lib/contact.functions';
import { useLocation, Link } from '@tanstack/react-router';
import { motion } from 'framer-motion';
import SiteShell from './SiteShell';
import { useProjects } from '../hooks/useProjects';
import { useSkills } from '../hooks/useSkills';

const CAPABILITIES = [
  { title: 'Penetration Testing', desc: 'Black-box & white-box assessments' },
  { title: 'Network Defense', desc: 'Log analysis & intrusion detection' },
  { title: 'Secure Code Review', desc: 'Automated & manual SAST/DAST' },
  { title: 'System Hardening', desc: 'Infrastructure best-practices' },
];

const TOOLS = ['Python', 'Nmap', 'Burp Suite', 'Metasploit', 'Wireshark', 'Docker', 'AWS', 'Linux', 'PostgreSQL', 'Git', 'Kubernetes'];

const rise = {
  initial: { opacity: 0, y: 18 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-60px' },
  transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] },
};

function SectionHead({ n, title, note }) {
  return (
    <div className="fr-head">
      <span className="fr-mono fr-head__n">{n}</span>
      <div>
        <h2 className="fr-head__title">{title}</h2>
        {note && <p className="fr-head__note">{note}</p>}
      </div>
    </div>
  );
}

export default function Home() {
  const location = useLocation();
  const { projects, loading: pLoading } = useProjects();
  const { skills } = useSkills();

  useEffect(() => {
    if (!location.hash) return;
    const el = document.getElementById(location.hash.replace('#', ''));
    if (el) setTimeout(() => el.scrollIntoView({ behavior: 'smooth' }), 60);
  }, [location.hash]);

  const submit = useServerFn(submitContact);
  const [status, setStatus] = useState('idle');
  const sendEmail = async (e) => {
    e.preventDefault();
    const formEl = e.currentTarget;
    const fd = new FormData(formEl);
    setStatus('sending');
    try {
      const res = await submit({ data: { name: fd.get('name'), email: fd.get('email'), message: fd.get('message') } });
      if (res?.ok) { formEl.reset(); setStatus('sent'); } else setStatus('error');
    } catch { setStatus('error'); }
  };

  return (
    <SiteShell>
      <section className="fr-hero">
        <div className="wrap">
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}>
            <p className="fr-mono fr-eyebrow"><i /> Available for engagements</p>
            <h1 className="fr-hero__title">Dinesh Kumar <span>— Cybersecurity Analyst &amp; Consultant.</span></h1>
            <p className="fr-hero__desc">
              I assess applications and infrastructure for security weaknesses, and build the software and controls that keep them protected.
            </p>
            <div className="fr-hero__cta">
              <a href="#contact" className="fr-btn fr-btn--primary">Get in touch</a>
              <a href="#work" className="fr-btn fr-btn--ghost">View work</a>
            </div>
          </motion.div>
          <div className="fr-hero__panel">
            <p className="fr-mono fr-hero__panel-label">Profile</p>
            <dl className="fr-facts">
              <div><dt className="fr-mono">Focus</dt><dd>Offensive security</dd></div>
              <div><dt className="fr-mono">Also</dt><dd>Secure development</dd></div>
              <div><dt className="fr-mono">Approach</dt><dd>Red &amp; blue team</dd></div>
              <div><dt className="fr-mono">Status</dt><dd>Open to roles</dd></div>
            </dl>
          </div>
        </div>
      </section>

      <section id="about" className="fr-section"><div className="wrap">
        <SectionHead n="01 / About" title="What I do" />
        <div className="fr-body">
          <p className="fr-about__lede">I work across the security lifecycle: testing systems the way an attacker would, monitoring for intrusions, reviewing code before it ships, and hardening the infrastructure underneath.</p>
          <ul className="fr-caps">
            {CAPABILITIES.map((c, i) => (
              <motion.li key={c.title} {...rise} transition={{ ...rise.transition, delay: i * 0.05 }}>
                <span className="fr-mono">0{i + 1}</span>
                <h3>{c.title}</h3>
                <p>{c.desc}</p>
              </motion.li>
            ))}
          </ul>
          <div className="fr-tools" aria-label="Tools I use"><span className="fr-tools__label fr-mono">Toolkit</span>{TOOLS.map((t) => <span key={t}>{t}</span>)}</div>
        </div>
      </div></section>

      {skills.length > 0 && (
        <section id="skills" className="fr-section"><div className="wrap">
          <SectionHead n="02 / Skills" title="Core skills" />
          <ul className="fr-skills fr-body">
            {skills.map((s) => (
              <li key={s.id}>
                <span className="fr-skills__name">{s.name}</span>
                <span className="fr-mono fr-skills__val">{s.proficiency}%</span>
                <span className="fr-bar"><motion.i initial={{ scaleX: 0 }} whileInView={{ scaleX: s.proficiency / 100 }} viewport={{ once: true }} transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }} /></span>
              </li>
            ))}
          </ul>
        </div></section>
      )}

      <section id="work" className="fr-section"><div className="wrap">
        <SectionHead n="03 / Work" title="Selected projects" note={pLoading ? 'Loading…' : null} />
        <div className="fr-body">
          <div className="fr-cases">
            {projects.map((p, i) => (
              <motion.article key={p.id} className="fr-case" {...rise} transition={{ ...rise.transition, delay: (i % 2) * 0.06 }}>
                <div className="fr-case__top fr-mono">
                  <span className={`fr-case__cat ${p.category === 'Red Team' ? 'is-red' : 'is-blue'}`}>{p.category}</span>
                  <span>{p.status}</span>
                </div>
                <h3>{p.title}</h3>
                <p>{p.description}</p>
                <div className="fr-case__bottom"><div className="fr-tags">{(p.tags || []).map((t) => <span key={t}>{t}</span>)}</div></div>
              </motion.article>
            ))}
          </div>
          <Link to="/certifications" className="fr-certlink">View certifications →</Link>
        </div>
      </div></section>

      <section id="resume" className="fr-section"><div className="wrap">
        <SectionHead n="04 / Résumé" title="Résumé" note="SOC Analyst · Incident Response · Threat Detection & Hunting · Security Automation" />
        <div className="fr-body fr-resume">
          <p>2+ years in security operations, incident response, threat hunting and digital forensics across multi-client enterprise environments.</p>
          <div className="fr-resume__actions">
            <a href="/resume.pdf" target="_blank" rel="noreferrer" className="fr-btn fr-btn--primary">View résumé</a>
            <a href="/resume.pdf" download="DineshKumar_Resume.pdf" className="fr-btn fr-btn--ghost">Download PDF ↓</a>
          </div>
        </div>
      </div></section>

      <section id="contact" className="fr-section fr-contact"><div className="wrap">
        <SectionHead n="05 / Contact" title="Get in touch" />
        <div className="fr-contact__grid fr-body">
          <div>
            <p className="fr-contact__desc">Available for security assessments, consulting and full-time roles. I usually reply within one business day.</p>
            <a href="mailto:dineshkumar1405.v@gmail.com" className="fr-mono fr-contact__mail">dineshkumar1405.v@gmail.com</a>
          </div>
          <form className="fr-form" onSubmit={sendEmail}>
            <label><span>Name</span><input name="name" required placeholder="Your name" /></label>
            <label><span>Email</span><input type="email" name="email" required placeholder="you@company.com" /></label>
            <label><span>Message</span><textarea name="message" rows={4} required placeholder="How can I help?" /></label>
            <button type="submit" className="fr-btn fr-btn--primary" disabled={status === 'sending'}>{status === 'sending' ? 'Sending…' : 'Send message'}</button>
            {status === 'sent' && <p className="fr-mono fr-form__note" role="status">Thanks — your message has been received.</p>}
            {status === 'error' && <p className="fr-mono fr-form__note" role="alert">Something went wrong. Please email me directly.</p>}
          </form>
        </div>
      </div></section>
    </SiteShell>
  );
}
