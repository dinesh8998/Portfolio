import { motion } from 'framer-motion';
import './Experience.css';
import { BiBriefcase } from 'react-icons/bi';

const EXPRIENCE_DATA = [
    {
        id: 1,
        role: "Senior AI SOC Analyst",
        company: "Trench Security",
        date: "Sep 2025 - Present",
        desc: "Contributed to a multi-model Agentic AI system managing specialized LLM agents for alert triage, reducing manual workload. Collaborated on AI-driven RAG pipelines for threat intelligence. Authored custom detection rules targeting ransomware and LotL techniques mapped to MITRE ATT&CK."
    },
    {
        id: 2,
        role: "SOC Analyst L1",
        company: "Secure Network Solutions",
        date: "Jun 2024 - Sep 2025",
        desc: "Delivered 24/7 SOC monitoring across 3+ enterprise clients using Wazuh and FortiSIEM. Engineered 15+ custom detection use cases improving true-positive rates. Performed deep-dive incident investigations and root cause analysis."
    },
    {
        id: 3,
        role: "Ethical Hacking Intern",
        company: "Kaashiv Infotech",
        date: "Jan 2023 - Mar 2023",
        desc: "Assisted with vulnerability assessments and penetration testing using Nmap, Metasploit, and Burp Suite. Strengthened security protocols and responsible disclosure workflows."
    }
];

const Experience = () => {
    return (
        <section id='experience' style={{ background: 'var(--bg-secondary)', paddingBottom: '5rem', paddingTop: '5rem' }}>
            <h5 className="mono-heading" style={{ textAlign: 'center' }}>// LOG_ARCHIVE</h5>
            <h2 className="text-light" style={{ color: 'var(--white)', textAlign: 'center', marginBottom: '4rem' }}>Operational Experience</h2>

            <div className="container experience__container">
                <div className="experience__timeline">
                    {EXPRIENCE_DATA.map((item, index) => (
                        <motion.div 
                            key={item.id}
                            initial={{ opacity: 0, y: 50 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: index * 0.2 }}
                            className="experience__item"
                        >
                            <div className="glass-panel" style={{ padding: '1.5rem' }}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem', color: 'var(--primary-color)' }}>
                                    <BiBriefcase />
                                    <h3 style={{ fontSize: '1.2rem', color: 'var(--white)', margin: 0 }}>{item.role}</h3>
                                </div>
                                <h5 style={{ color: 'var(--secondary-color)', fontSize: '0.9rem', marginBottom: '0.5rem' }}>{item.company}</h5>
                                <small className="mono-heading" style={{ display: 'block', marginBottom: '1rem', color: 'var(--text-secondary)', fontSize: '0.75rem' }}>{item.date}</small>
                                <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
                                    {item.desc}
                                </p>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Experience;
