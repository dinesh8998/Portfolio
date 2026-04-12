import { useState } from 'react';
import { motion } from 'framer-motion';
import { BiCertification } from 'react-icons/bi';
import { FaShieldAlt, FaNetworkWired, FaServer } from 'react-icons/fa';

const CERTS_DATA = [
    { id: 1, title: "CEH — Certified Ethical Hacker", issuer: "EC-Council", icon: <FaShieldAlt /> },
    { id: 2, title: "CCNA — Cisco Certified Network Associate", issuer: "Suren Networks", icon: <FaNetworkWired /> },
    { id: 3, title: "Fortinet NSE 1 & NSE 2", issuer: "Fortinet Network Security", icon: <FaShieldAlt /> },
    { id: 4, title: "FCP — FortiSIEM 7.2 Administrator", issuer: "Fortinet", icon: <FaServer /> },
    { id: 5, title: "Cisco Network Defense Certification", issuer: "Cisco Networking Academy", icon: <FaNetworkWired /> },
    { id: 6, title: "TCM Security — Linux & Programming", issuer: "TCM Security", icon: <FaServer /> },
    { id: 7, title: "LAHTP — Hacking Through Programming", issuer: "Self Made Ninja Academy", icon: <FaShieldAlt /> },
];



const Certifications = () => {
    const [selectedCert, setSelectedCert] = useState(null);

    return (
        <section id='certifications' style={{ paddingBottom: '5rem', paddingTop: '5rem' }}>
            <h5 className="mono-heading" style={{ textAlign: 'center' }}>// QUALIFICATIONS</h5>
            <h2 className="text-light" style={{ color: 'var(--white)', textAlign: 'center', marginBottom: '4rem' }}>Certifications</h2>

            <div className="container" style={{ display: 'flex', flexDirection: 'column', gap: '4rem' }}>
                
                {/* Certifications Grid */}
                <div>
                    <h3 style={{ marginBottom: '2rem', display: 'flex', alignItems: 'center', gap: '0.8rem', color: 'var(--primary-color)' }}>
                        <BiCertification size={28} /> Active Certifications
                    </h3>
                    <div style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
                        gap: '1.5rem'
                    }}>
                        {CERTS_DATA.map((cert, index) => (
                            <motion.div
                                key={cert.id}
                                onClick={() => setSelectedCert(cert)}
                                initial={{ opacity: 0, scale: 0.9 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                transition={{ duration: 0.3, delay: index * 0.1 }}
                                className="glass-panel"
                                style={{
                                    cursor: 'pointer',
                                    display: 'flex',
                                    flexDirection: 'column',
                                    gap: '1rem',
                                    padding: '1.5rem',
                                    border: '1px solid rgba(0, 229, 255, 0.2)'
                                }}
                            >
                                <div style={{ color: 'var(--secondary-color)', fontSize: '1.8rem' }}>
                                    {cert.icon}
                                </div>
                                <div>
                                    <h4 style={{ color: 'var(--white)', fontSize: '1rem', marginBottom: '0.3rem' }}>{cert.title}</h4>
                                    <small className="mono-heading" style={{ color: 'var(--text-secondary)', fontSize: '0.75rem' }}>// {cert.issuer}</small>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>



            </div>

            {/* Certificate Modal Overlay */}
            {selectedCert && (
                <div 
                    className="cert-modal-overlay" 
                    onClick={() => setSelectedCert(null)}
                    style={{
                        position: 'fixed',
                        top: 0, left: 0, right: 0, bottom: 0,
                        background: 'rgba(0,0,0,0.8)',
                        backdropFilter: 'blur(5px)',
                        zIndex: 99999,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        padding: '1rem'
                    }}
                >
                    <motion.div 
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="glass-panel"
                        onClick={(e) => e.stopPropagation()}
                        style={{
                            position: 'relative',
                            width: '90%',
                            maxWidth: '700px',
                            minHeight: '350px',
                            display: 'flex',
                            flexDirection: 'column',
                            alignItems: 'center',
                            justifyContent: 'center',
                            gap: '1rem',
                            textAlign: 'center'
                        }}
                    >
                        <button 
                            onClick={() => setSelectedCert(null)}
                            style={{
                                position: 'absolute',
                                top: '1rem',
                                right: '1rem',
                                background: 'transparent',
                                color: 'var(--white)',
                                border: 'none',
                                fontSize: '2rem',
                                cursor: 'pointer',
                                lineHeight: '1'
                            }}
                        >
                            &times;
                        </button>

                        <div style={{ color: 'var(--secondary-color)', fontSize: '3rem', marginBottom: '0.5rem' }}>
                            {selectedCert.icon}
                        </div>
                        <h2 style={{ color: 'var(--primary-color)', fontSize: '1.5rem', marginBottom: '0.2rem' }}>{selectedCert.title}</h2>
                        <p style={{ color: 'var(--text-secondary)', marginBottom: '1.5rem' }}>Issuer: {selectedCert.issuer}</p>
                        
                        {selectedCert.image ? (
                               <img src={selectedCert.image} alt={selectedCert.title} style={{ maxWidth: '100%', maxHeight: '60vh', borderRadius: '8px' }} />
                        ) : (
                               <div style={{
                                   width: '100%',
                                   height: '200px',
                                   border: '2px dashed var(--primary-color)',
                                   borderRadius: '8px',
                                   display: 'flex',
                                   alignItems: 'center',
                                   justifyContent: 'center',
                                   color: 'var(--primary-color)',
                                   opacity: 0.6,
                                   fontFamily: 'var(--font-mono)'
                               }}>
                                   [ Certificate Image Pending Upload ]
                               </div>
                        )}
                    </motion.div>
                </div>
            )}
        </section>
    );
};

export default Certifications;
