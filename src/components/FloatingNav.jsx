import { useState, useEffect } from 'react';
import { AiOutlineHome, AiOutlineUser } from 'react-icons/ai';
import { BiBook, BiMessageSquareDetail, BiBriefcase, BiCertification } from 'react-icons/bi';
import './FloatingNav.css';

const FloatingNav = () => {
    const [activeNav, setActiveNav] = useState('#');

    useEffect(() => {
        const sections = document.querySelectorAll('header, section');
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const id = '#' + entry.target.getAttribute('id');
                    setActiveNav(id);
                }
            });
        }, { threshold: 0.3 }); // Trigger when 30% of section is visible

        sections.forEach(section => observer.observe(section));

        return () => sections.forEach(section => observer.unobserve(section));
    }, []);

    return (
        <nav className="floating-nav">
            <a
                href="#"
                onClick={() => setActiveNav('#')}
                className={activeNav === '#' ? 'active' : ''}
            >
                <AiOutlineHome />
            </a>
            <a
                href="#about"
                onClick={() => setActiveNav('#about')}
                className={activeNav === '#about' ? 'active' : ''}
            >
                <AiOutlineUser />
            </a>
            <a
                href="#experience"
                onClick={() => setActiveNav('#experience')}
                className={activeNav === '#experience' ? 'active' : ''}
            >
                <BiBriefcase />
            </a>
            <a
                href="#portfolio"
                onClick={() => setActiveNav('#portfolio')}
                className={activeNav === '#portfolio' ? 'active' : ''}
            >
                <BiBook />
            </a>
            <a
                href="#certifications"
                onClick={() => setActiveNav('#certifications')}
                className={activeNav === '#certifications' ? 'active' : ''}
            >
                <BiCertification />
            </a>
            <a
                href="#contact"
                onClick={() => setActiveNav('#contact')}
                className={activeNav === '#contact' ? 'active' : ''}
            >
                <BiMessageSquareDetail />
            </a>
        </nav>
    );
};

export default FloatingNav;
