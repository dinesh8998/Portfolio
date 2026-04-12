import { useState } from 'react';
import { motion } from 'framer-motion';
import './Projects.css';

const Projects = () => {
    const [activeTab, setActiveTab] = useState('all');

    const projects = [
        {
            title: "Agentic AI SOC Automation",
            category: "AI & Automation",
            status: "Active",
            desc: "Multi-model Agentic AI system managing LLM agents for alert triage, RAG pipelines, and automated context enrichment.",
            tags: ["LLMs", "RAG", "Prompt Engineering"],
        },
        {
            title: "Advanced Detection Engineering",
            category: "SIEM & SOC",
            status: "Active",
            desc: "Authored custom correlation use cases targeting ransomware, LotL techniques, and anomalous privilege escalation mapped to MITRE.",
            tags: ["CrowdStrike Falcon", "Threat Hunting", "Log Correlation"],
        },
        {
            title: "Wazuh POC - SIEM Deployment",
            category: "SIEM & SOC",
            status: "Online",
            desc: "Designed production-grade Wazuh environment. Stress-tested detection rules to minimize false positives.",
            tags: ["Wazuh", "Linux Admin", "SIEM"],
        },
        {
            title: "FortiSIEM - 24/7 Monitoring",
            category: "SIEM & SOC",
            status: "Completed",
            desc: "Engineered 15+ custom detection rules, improved true-positive rates, and delivered full-lifecycle incident response.",
            tags: ["FortiSIEM", "Incident Response", "FortiGate"],
        }
    ];

    const filteredProjects = activeTab === 'all'
        ? projects
        : projects.filter(p => p.category.toLowerCase().replace(' ', '') === activeTab.replace(' ', ''));

    return (
        <section id="portfolio" style={{ paddingTop: '5rem', paddingBottom: '5rem' }}>
            <h5 className="mono-heading" style={{ textAlign: 'center' }}>// MISSION_LOG</h5>
            <h2 style={{ textAlign: 'center', marginBottom: '4rem', color: 'var(--white)' }}>Active Operations</h2>

            <div className="container portfolio__container">
                {/* Tabs */}
                <div className="portfolio__tabs" style={{
                    display: 'flex',
                    flexWrap: 'wrap',
                    justifyContent: 'center',
                    gap: '1rem',
                    marginBottom: '3rem'
                }}>
                    {['All', 'AI & Automation', 'SIEM & SOC', 'Red Team'].map(tab => (
                        <button
                            key={tab}
                            onClick={() => setActiveTab(tab.toLowerCase())}
                            className="cyber-btn"
                            style={{
                                background: activeTab === tab.toLowerCase() ? 'rgba(0, 229, 255, 0.15)' : 'transparent',
                                color: activeTab === tab.toLowerCase() ? 'var(--white)' : 'var(--primary-color)',
                                borderColor: activeTab === tab.toLowerCase() ? 'var(--white)' : 'var(--primary-color)',
                                textShadow: activeTab === tab.toLowerCase() ? '0 0 10px var(--primary-color)' : 'none'
                            }}
                        >
                            {tab}
                        </button>
                    ))}
                </div>

                {/* Dashboard List View */}
                <div className="portfolio__list" style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                    {filteredProjects.map((project, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            transition={{ delay: index * 0.1 }}
                            className="glass-panel"
                            style={{
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'space-between',
                                padding: '1.5rem 2rem',
                                borderRadius: '1rem',
                                flexDirection: 'row',
                                flexWrap: 'wrap',
                                gap: '1rem'
                            }}
                        >
                            <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem', flex: 1, minWidth: '100%' }}>
                                {/* Status Indicator */}
                                <div style={{
                                    width: '12px',
                                    height: '12px',
                                    borderRadius: '50%',
                                    background: project.status === 'Online' || project.status === 'Active' ? 'var(--primary-color)' : 'var(--secondary-color)',
                                    boxShadow: `0 0 10px ${project.status === 'Online' || project.status === 'Active' ? 'var(--primary-color)' : 'var(--secondary-color)'}`
                                }}></div>

                                <div style={{ flex: 1 }}>
                                    <h3 style={{ margin: 0, fontSize: '1.2rem', color: 'var(--white)', wordBreak: 'break-word', lineHeight: '1.4' }}>{project.title}</h3>
                                    <small style={{ color: 'var(--text-secondary)' }}>{project.category} // {project.status}</small>
                                </div>
                            </div>

                            <div className="tags" style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                                {project.tags.map(tag => (
                                    <span key={tag} style={{
                                        fontSize: '0.8rem',
                                        padding: '0.2rem 0.8rem',
                                        background: 'rgba(0, 229, 255, 0.1)',
                                        borderRadius: '2rem',
                                        color: 'var(--white)',
                                        fontFamily: 'var(--font-mono)',
                                        border: '1px solid rgba(0, 229, 255, 0.3)'
                                    }}>
                                        {tag}
                                    </span>
                                ))}
                            </div>

                            <div className="actions" style={{ marginLeft: 'auto' }}>
                                <a href="#" className="cyber-btn" style={{ padding: '0.5rem 1.2rem', fontSize: '0.8rem' }}>View Log</a>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Projects;
