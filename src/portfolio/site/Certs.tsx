// @ts-nocheck
import { motion } from 'framer-motion';
import SiteShell from './SiteShell';
import { useCertificates } from '../hooks/useCertificates';
import NetworkMap from './NetworkMap';

export default function Certs() {
  const { certificates, loading } = useCertificates();
  return (
    <SiteShell>
      <NetworkMap />
      <section className="fr-section fr-certs"><div className="wrap">
        <div className="fr-head">
          <span className="fr-mono fr-head__n">Credentials</span>
          <div><h1 className="fr-head__title">Certifications</h1>
          <p className="fr-head__note">{loading ? 'Loading…' : `${certificates.length} on record`}</p></div>
        </div>
        <ul className="fr-certlist">
          {certificates.map((c, i) => {
            const Tag = c.credential_url ? 'a' : 'div';
            return (
              <motion.li key={c.id} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.06 }}>
                <article className="fr-certificate">
                  <Tag className="fr-cert" {...(c.credential_url ? { href: c.credential_url, target: '_blank', rel: 'noreferrer' } : {})}>
                    <span className="fr-mono fr-cert__n">{String(i + 1).padStart(2, '0')}</span>
                    <h2 className="fr-cert__name">{c.name}</h2>
                    <span className="fr-cert__issuer">{c.issuer}</span>
                    <span className="fr-mono fr-cert__date">{c.issued_date}{c.credential_url ? ' ↗' : ''}</span>
                  </Tag>
                  {c.credential_url && /\.(jpeg|jpg|png|webp)(\?.*)?$/i.test(c.credential_url) ? (
                    <a className="fr-cert__preview" href={c.credential_url} target="_blank" rel="noreferrer" aria-label={`Open original ${c.name}`}>
                      <img src={c.credential_url} alt={`${c.name} certificate awarded to Dinesh Kumar`} loading="lazy" decoding="async" />
                    </a>
                  ) : c.credential_url === '/certs/ceh-certificate.pdf' ? (
                    <a className="fr-cert__preview" href={c.credential_url} target="_blank" rel="noreferrer" aria-label={`Open original ${c.name}`}>
                      <img src="/certs/ceh-certificate-preview.webp" alt="Certified Ethical Hacker certificate awarded to Dinesh Kumar" loading="lazy" decoding="async" />
                    </a>
                  ) : c.id === 'lahtp' ? (
                    <p className="fr-cert__course">Completed training · <a href={c.credential_url} target="_blank" rel="noreferrer">LAHTP Legacy course ↗</a></p>
                  ) : null}
                </article>
              </motion.li>
            );
          })}
        </ul>
      </div></section>
    </SiteShell>
  );
}
