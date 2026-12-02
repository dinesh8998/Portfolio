// @ts-nocheck
import { motion } from 'framer-motion';
import { useSkills } from '../hooks/useSkills';
import './Skills.css';

const Skills = () => {
    const { skills, loading } = useSkills();

    if (!loading && skills.length === 0) return null;

    return (
        <section id="skills" className="section">
            <p className="eyebrow">Proficiency</p>
            <h2 className="section-heading">Skills</h2>

            <div className="container skills__container">
                {loading ? (
                    <p className="portfolio__empty">Loading skills…</p>
                ) : (
                    skills.map((skill, index) => (
                        <div className="skill-bar" key={skill.id}>
                            <div className="skill-bar__head">
                                <span className="skill-bar__name">{skill.name}</span>
                                <span className="skill-bar__value">{skill.proficiency}%</span>
                            </div>
                            <motion.div className="skill-bar__track" initial="hidden" whileInView="show" viewport={{ once: true, amount: 0 }}>
                                <motion.div
                                    className="skill-bar__fill"
                                    variants={{ hidden: { width: 0 }, show: { width: `${skill.proficiency}%` } }}
                                    transition={{ duration: 0.9, delay: index * 0.08, ease: 'easeOut' }}
                                />
                            </motion.div>
                        </div>
                    ))
                )}
            </div>
        </section>
    );
};

export default Skills;
