// @ts-nocheck
import { motion } from 'framer-motion';
import { FaServer, FaNetworkWired, FaBug, FaCode } from 'react-icons/fa';
import './About.css';

import TerminalBlock from '../components/TerminalBlock';
import { trackSpotlight } from '../utils/spotlight';

const TERMINAL_LINES = [
    "Initializing bio_sequence...",
    "LOCATION: California, USA",
    "FOCUS: Offensive security & software engineering",
    "METHODOLOGY: Deep-dive architecture analysis",
    "OBJECTIVE: Identify vulnerabilities before they ship",
    "STATUS: Building resilient systems..."
];

const CAPABILITIES = [
    { icon: <FaBug />, title: "Penetration Testing", desc: "Black-box & white-box assessments" },
    { icon: <FaNetworkWired />, title: "Network Defense", desc: "Log analysis & intrusion detection" },
    { icon: <FaCode />, title: "Secure Code Review", desc: "Automated & manual SAST/DAST" },
    { icon: <FaServer />, title: "System Hardening", desc: "Infrastructure best-practices" }
];

const About = () => {
    return (
        <section id='about' className="section">
            <p className="eyebrow">About</p>
            <h2 className="section-heading">Technical capabilities</h2>

            <div className="container about__container">
                <div className="about__me">
                    <TerminalBlock lines={TERMINAL_LINES} className="spotlight" onMouseMove={trackSpotlight} />
                    <a href="#contact" className="btn-pill btn-pill-secondary about__cta">
                        Get a system audit
                    </a>
                </div>

                <div className="about__content">
                    <div className="about__cards">
                        {CAPABILITIES.map((card, index) => (
                            <motion.article
                                key={card.title}
                                initial={{ opacity: 0, y: 12 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.08, duration: 0.5 }}
                                className="about__card spotlight"
                                onMouseMove={trackSpotlight}
                            >
                                <div className="about__icon">{card.icon}</div>
                                <h5>{card.title}</h5>
                                <small>{card.desc}</small>
                            </motion.article>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default About;
