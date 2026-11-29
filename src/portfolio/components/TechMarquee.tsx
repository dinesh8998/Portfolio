// @ts-nocheck
import './TechMarquee.css';

const SKILLS = [
    'Python', 'Nmap', 'Burp Suite',
    'Metasploit', 'Wireshark', 'Docker', 'AWS', 'Linux', 'PostgreSQL', 'Git', 'Kubernetes',
];

const TechMarquee = () => {
    const items = [...SKILLS, ...SKILLS];

    return (
        <div className="marquee">
            <div className="marquee__track">
                {items.map((skill, i) => (
                    <span className="marquee__item" key={`${skill}-${i}`}>{skill}</span>
                ))}
            </div>
        </div>
    );
};

export default TechMarquee;
