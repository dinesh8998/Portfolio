import { motion } from 'framer-motion';
import { FaServer, FaNetworkWired, FaBug, FaCode } from 'react-icons/fa';
import './About.css';

import TerminalBlock from './TerminalBlock';

const TERMINAL_LINES = [
    "Initializing bio_sequence...",
    "LOCATION: Bengaluru, India",
    "TARGET: Agentic AI & SOC Automation",
    "METHODOLOGY: AI-driven detection & Threat Hunting.",
    "CERTIFICATIONS: CEH, FCP, CCNA.",
    "STATUS: Architecting AI SOC pipelines..."
];

const About = () => {
    return (
        <section id='about' style={{ background: 'var(--bg-variant)', paddingBottom: '5rem', paddingTop: '5rem' }}>
            <h5 className="mono-heading" style={{ color: 'var(--primary-color)', textAlign: 'center' }}>// INFRASTRUCTURE_MAPPING</h5>
            <h2 className="text-light" style={{ color: 'var(--white)', textAlign: 'center', marginBottom: '4rem' }}>Technical Capabilities</h2>

            <div className="container about__container" style={{
                display: 'grid',
                gridTemplateColumns: '35% 60%',
                gap: '5%',
                marginTop: '3rem'
            }}>

                {/* Left: Bio / Terminal Text */}
                <div className="about__me">
                    <TerminalBlock lines={TERMINAL_LINES} />
                    {/* <p className="about__me-text" style={{
                        fontFamily: 'monospace',
                        color: 'var(--text-secondary)',
                        borderLeft: '2px solid var(--theme-orange)',
                        paddingLeft: '1.5rem',
                        lineHeight: '1.8'
                    }}>
                        &gt; Initializing bio_sequence...<br /><br />
                        System recovered. Terminal animation temporarily disabled for diagnostics.
                    </p> */}
                    <a href="#contact" className='cyber-btn' style={{
                        marginTop: '2rem',
                        display: 'inline-block'
                    }}>
                        Initialize Diagnostics
                    </a>
                </div>

                {/* Right: Wireframe Service Content */}
                <div className="about__content">
                    <div className="about__cards" style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(2, 1fr)',
                        gap: '1.5rem'
                    }}>
                        {[
                            { icon: <FaServer />, title: "SIEM & SOC AI", desc: "Agentic AI, LLM Integrations & automated alert triage." },
                            { icon: <FaBug />, title: "Detection Eng.", desc: "Custom correlation rules & MITRE ATT&CK mapping." },
                            { icon: <FaNetworkWired />, title: "Security Tools", desc: "CrowdStrike Falcon, Wazuh & FortiSIEM expertise." },
                            { icon: <FaCode />, title: "Network Defense", desc: "FortiGate HA, SD-WAN, IPsec VPNs & Zero-Trust." }
                        ].map((card, index) => (
                            <motion.article
                                key={index}
                                initial={{ opacity: 0, scale: 0.95 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                transition={{ delay: index * 0.1 }}
                                className="glass-panel"
                                style={{
                                    padding: '2rem',
                                    position: 'relative',
                                    overflow: 'hidden',
                                    border: '1px solid var(--glass-border)'
                                }}
                            >
                                <div className="about__icon" style={{
                                    color: 'var(--secondary-color)',
                                    fontSize: '1.8rem',
                                    marginBottom: '1.2rem'
                                }}>
                                    {card.icon}
                                </div>
                                <h5 style={{ color: 'var(--white)', marginBottom: '0.8rem', fontSize: '1.1rem' }}>{card.title}</h5>
                                <small style={{ color: 'var(--text-secondary)', fontFamily: 'var(--font-sans)', fontSize: '0.9rem', lineHeight: '1.5' }}>{card.desc}</small>
                            </motion.article>
                        ))}
                    </div>
                </div>
            </div>

            {/* Pagination / Decorator */}
            <div style={{
                textAlign: 'right',
                paddingRight: '10%',
                marginTop: '2rem',
                fontFamily: 'monospace',
                color: '#333',
                fontSize: '2rem',
                fontWeight: 'bold'
            }}>
                /02
            </div>
        </section>
    );
};

export default About;
