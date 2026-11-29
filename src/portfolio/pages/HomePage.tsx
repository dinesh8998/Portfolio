// @ts-nocheck
import { useEffect } from 'react';
import { useLocation } from '@tanstack/react-router';
import Header from '../components/Header';
import TechMarquee from '../components/TechMarquee';
import Skills from '../components/Skills';
import About from './About';
import Projects from './Projects';
import Contact from './Contact';

const HomePage = () => {
    const location = useLocation();

    useEffect(() => {
        if (!location.hash) return;
        const el = document.getElementById(location.hash.replace('#', ''));
        if (el) {
            setTimeout(() => el.scrollIntoView({ behavior: 'smooth' }), 100);
        }
    }, [location.hash]);

    return (
        <>
            <Header />
            <TechMarquee />
            <About />
            <Skills />
            <Projects />
            <Contact />
        </>
    );
};

export default HomePage;
