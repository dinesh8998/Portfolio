// @ts-nocheck
import { useEffect, useState } from 'react';
import { useServerFn } from '@tanstack/react-start';
import { submitContact } from '@/lib/contact.functions';
import { useLocation, Link } from '@tanstack/react-router';
import { motion } from 'framer-motion';
import SiteShell from './SiteShell';
import NetworkMap from './NetworkMap';
import { useProjects } from '../hooks/useProjects';
import { useSkills } from '../hooks/useSkills';
import { useCertificates } from '../hooks/useCertificates';

const CAPABILITIES = [
  { title: 'Incident Response & DFIR', desc: 'Full-lifecycle response to phishing, brute-force and malware incidents, including triage, containment, forensic timelines and root-cause analysis.' },
  { title: 'Detection Engineering & Threat Hunting', desc: 'Custom FortiSIEM use cases, correlation rules and MITRE ATT&CK-mapped detections, supported by proactive hunts with CrowdStrike Falcon.' },
  { title: 'AI-driven SOC Automation', desc: 'Agentic AI workflows with specialised LLM agents for alert triage, threat classification, enrichment, prioritisation and analyst notification.' },
  { title: 'LLM, RAG & Prompt Engineering', desc: 'Optimised prompts and retrieval-augmented pipelines over threat intelligence, historical IOCs, TTPs and incidents for faster, context-rich investigations.' },
  { title: 'SIEM, EDR & Network Security', desc: '24/7 multi-client monitoring with Wazuh, FortiSIEM and CrowdStrike Falcon, plus FortiGate administration across VPN, SD-WAN and HA.' },
  { title: 'Adversary Detection & Vulnerability Assessment', desc: 'Translate adversary tactics into actionable detections and assess vulnerabilities through penetration testing with Nmap, Metasploit and Burp Suite.' },
];

const TOOLS = ['Agentic AI', 'LLMs', 'RAG', 'Prompt Engineering', 'Wazuh', 'FortiSIEM', 'CrowdStrike Falcon', 'FortiGate', 'MITRE ATT&CK', 'Python', 'Bash', 'SQL', 'Nessus', 'Nmap', 'Metasploit', 'Burp Suite', 'Wireshark', 'Ghidra', 'Linux'];

const EXPERIENCE = [
  {
    role: 'Senior AI SOC Analyst', org: 'Trench Security · Bengaluru', when: 'Sep 2025 — Present',
    points: [
      'Contributed to a multi-model Agentic AI system of specialised LLM agents for alert triage, threat classification and enrichment, absorbing repetitive L1 work.',
      'Co-developed RAG pipelines over an internal threat-intel knowledge base so analysts can query historical IOCs, TTPs and incidents in natural language.',
      'Built end-to-end SOC automation: alert ingestion, enrichment, scoring, AI-based prioritisation and analyst notification.',
      'Authored detection rules for ransomware precursors, credential harvesting, living-off-the-land and privilege escalation, mapped to MITRE ATT&CK.',
    ],
  },
  {
    role: 'SOC Analyst L1', org: 'Secure Network Solutions · Chennai', when: 'Jun 2024 — Sep 2025',
    points: [
      'Delivered 24/7 SOC monitoring for 3+ enterprise clients on Wazuh and FortiSIEM.',
      'Engineered and validated 15+ custom detection use cases and correlation rules in FortiSIEM.',
      'Ran full-lifecycle incident response on phishing, brute-force and malware events, with forensic timelines and containment reports.',
      'Administered CrowdStrike Falcon and FortiGate (SD-WAN, IPsec, SSL VPN, HA); hunted threats with Falcon Event Search and Threat Graph.',
    ],
  },
  {
    role: 'Ethical Hacking Intern', org: 'Kaashiv Infotech · Chennai', when: 'Jan 2023 — Mar 2023',
    points: ['Supported vulnerability assessments and penetration tests with Nmap, Metasploit and Burp Suite.'],
  },
];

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
  const { certificates } = useCertificates();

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
              SOC analyst with 2+ years in incident response, threat detection and hunting across multi-client enterprise environments — now building AI-driven security automation.
            </p>
            <div className="fr-hero__cta">
              <a href="#contact" className="fr-btn fr-btn--primary">Get in touch</a>
              <a href="#work" className="fr-btn fr-btn--ghost">View work</a>
            </div>
          </motion.div>
          <div className="fr-hero__panel">
            <p className="fr-mono fr-hero__panel-label">Profile</p>
            <dl className="fr-facts">
              <div><dt className="fr-mono">Role</dt><dd>Senior AI SOC Analyst</dd></div>
              <div><dt className="fr-mono">Focus</dt><dd>Incident response</dd></div>
              <div><dt className="fr-mono">Also</dt><dd>AI security automation</dd></div>
              <div><dt className="fr-mono">Experience</dt><dd>2+ years</dd></div>
            </dl>
          </div>
        </div>
      </section>

      <NetworkMap />

      <section id="about" className="fr-section"><div className="wrap">
        <SectionHead n="01 / About" title="What I do" />
        <div className="fr-body">
          <p className="fr-about__lede">As a Senior AI SOC Analyst at Trench Security, I contribute to AI-driven SOC operations with a focus on detection engineering and security automation. I develop and optimise pipelines for alert ingestion, enrichment and scoring using LLMs, RAG and prompt engineering, while translating adversary tactics into actionable detection rules aligned with MITRE ATT&amp;CK.</p>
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
                <motion.span className="fr-bar" initial="hidden" whileInView="show" viewport={{ once: true, amount: 0 }}><motion.i variants={{ hidden: { scaleX: 0 }, show: { scaleX: s.proficiency / 100 } }} transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }} /></motion.span>
              </li>
            ))}
          </ul>
        </div></section>
      )}

      <section id="experience" className="fr-section"><div className="wrap">
        <SectionHead n="03 / Experience" title="Experience" />
        <ol className="fr-exp fr-body">
          {EXPERIENCE.map((x, i) => (
            <motion.li key={x.role} {...rise} transition={{ ...rise.transition, delay: i * 0.05 }}>
              <div className="fr-exp__meta">
                <span className="fr-mono">{x.when}</span>
              </div>
              <div>
                <h3>{x.role}</h3>
                <p className="fr-exp__org">{x.org}</p>
                <ul>{x.points.map((pt) => <li key={pt}>{pt}</li>)}</ul>
              </div>
            </motion.li>
          ))}
        </ol>
      </div></section>

      <section id="work" className="fr-section"><div className="wrap">
        <SectionHead n="04 / Work" title="Selected projects" note={pLoading ? 'Loading…' : null} />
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
          <ul className="fr-certlist fr-certs-home">
            {certificates.map((c, i) => (
              <li key={c.id}><div className="fr-cert">
                <span className="fr-mono fr-cert__n">{String(i + 1).padStart(2, '0')}</span>
                <span className="fr-cert__name">{c.name}</span>
                <span className="fr-cert__issuer">{c.issuer}</span>
                <span className="fr-mono fr-cert__date">{c.issued_date}</span>
              </div></li>
            ))}
          </ul>
        </div>
      </div></section>

      <section id="resume" className="fr-section"><div className="wrap">
        <SectionHead n="05 / Résumé" title="Résumé" note="SOC Analyst · Incident Response · Threat Detection & Hunting · Security Automation" />
        <div className="fr-body fr-resume">
          <p>2+ years in security operations, incident response, threat hunting and digital forensics across multi-client enterprise environments.</p>
          <div className="fr-resume__actions">
            <a href="/resume.pdf" target="_blank" rel="noreferrer" className="fr-btn fr-btn--primary">View résumé</a>
            <a href="/resume.pdf" download="DineshKumar_Resume.pdf" className="fr-btn fr-btn--ghost">Download PDF ↓</a>
          </div>
        </div>
      </div></section>

      <section id="contact" className="fr-section fr-contact"><div className="wrap">
        <SectionHead n="06 / Contact" title="Get in touch" />
        <div className="fr-contact__grid fr-body">
          <div>
            <p className="fr-contact__desc">Available for security assessments, consulting and full-time roles. I usually reply within one business day.</p>
            <div className="fr-contact__links">
              <div className="fr-contact__item">
                <span className="fr-mono fr-contact__label">Email</span>
                <a href="mailto:dineshkumar1405.v@gmail.com" className="fr-mono fr-contact__mail">dineshkumar1405.v@gmail.com</a>
              </div>
              <div className="fr-contact__item">
                <span className="fr-mono fr-contact__label">Contact number</span>
                <a href="tel:+919176867345" className="fr-mono fr-contact__mail">+91 91768 67345</a>
              </div>
            </div>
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
