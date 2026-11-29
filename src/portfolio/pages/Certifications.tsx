// @ts-nocheck
import { motion } from 'framer-motion';
import { BsPatchCheck } from 'react-icons/bs';
import { useCertificates } from '../hooks/useCertificates';
import { trackSpotlight } from '../utils/spotlight';
import './Certifications.css';

const Certifications = () => {
    const { certificates, loading } = useCertificates();

    return (
        <section className="section certifications-page">
            <div className="container">
                <p className="eyebrow">Credentials</p>
                <h1 className="section-heading">Certifications</h1>
                <p className="certifications__intro">
                    Industry certifications and completed training that back up the work above.
                </p>

                {loading ? (
                    <p className="portfolio__empty">Loading certificates…</p>
                ) : certificates.length === 0 ? (
                    <p className="portfolio__empty">No certificates added yet.</p>
                ) : (
                    <div className="certifications__grid">
                        {certificates.map((cert, index) => {
                            const CardTag = cert.credential_url ? motion.a : motion.div;
                            return (
                                <CardTag
                                    key={cert.id}
                                    href={cert.credential_url || undefined}
                                    target={cert.credential_url ? '_blank' : undefined}
                                    rel={cert.credential_url ? 'noreferrer' : undefined}
                                    initial={{ opacity: 0, y: 12 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: index * 0.06, duration: 0.5 }}
                                    className={`certificate-card spotlight ${cert.credential_url ? 'is-clickable' : ''}`}
                                    onMouseMove={trackSpotlight}
                                >
                                    <div className="certificate-card__icon">
                                        <BsPatchCheck />
                                    </div>
                                    <h3>{cert.name}</h3>
                                    <p className="certificate-card__issuer">{cert.issuer}</p>
                                    <small className="certificate-card__date">{cert.issued_date}</small>
                                    {cert.credential_url && (
                                        <span className="certificate-card__link">View credential →</span>
                                    )}
                                </CardTag>
                            );
                        })}
                    </div>
                )}
            </div>
        </section>
    );
};

export default Certifications;
