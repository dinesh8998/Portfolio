// @ts-nocheck
import { useState } from 'react';
import { motion } from 'framer-motion';
import { useProjects } from '../hooks/useProjects';
import { trackSpotlight } from '../utils/spotlight';
import './Projects.css';

const TABS = ['All', 'Red Team', 'Blue Team'];

const Projects = () => {
    const [activeTab, setActiveTab] = useState('all');
    const { projects, loading } = useProjects();

    const filteredProjects = activeTab === 'all'
        ? projects
        : projects.filter(p => p.category.toLowerCase() === activeTab);

    return (
        <section id="portfolio" className="section">
            <p className="eyebrow">Work</p>
            <h2 className="section-heading">Selected projects</h2>

            <div className="container portfolio__container">
                <div className="portfolio__tabs">
                    {TABS.map(tab => {
                        const key = tab.toLowerCase();
                        const active = activeTab === key;
                        return (
                            <button
                                key={tab}
                                onClick={() => setActiveTab(key)}
                                className={`portfolio__tab ${active ? 'is-active' : ''}`}
                            >
                                {tab}
                            </button>
                        );
                    })}
                </div>

                {loading ? (
                    <p className="portfolio__empty">Loading projects…</p>
                ) : filteredProjects.length === 0 ? (
                    <p className="portfolio__empty">No projects in this category yet.</p>
                ) : (
                    <div className="portfolio__list">
                        {filteredProjects.map((project, index) => (
                            <motion.div
                                key={project.id}
                                initial={{ opacity: 0, y: 12 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.06, duration: 0.5 }}
                                className="portfolio__row spotlight"
                                onMouseMove={trackSpotlight}
                            >
                                <div className="portfolio__row-main">
                                    <span className={`status-dot ${project.status === 'Isolated' ? 'is-muted' : 'is-live'}`} />
                                    <div>
                                        <h3>{project.title}</h3>
                                        <small>{project.category} · {project.status}</small>
                                    </div>
                                </div>

                                <div className="portfolio__tags">
                                    {(project.tags || []).map(tag => (
                                        <span key={tag} className="portfolio__tag">{tag}</span>
                                    ))}
                                </div>

                                <a href="#" className="portfolio__details">Details →</a>
                            </motion.div>
                        ))}
                    </div>
                )}
            </div>
        </section>
    );
};

export default Projects;
