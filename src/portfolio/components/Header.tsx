// @ts-nocheck
import { useRef } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import CTA from './CTA';
import './Header.css';

const Header = () => {
    const cardRef = useRef(null);
    const mx = useMotionValue(0);
    const my = useMotionValue(0);

    const rotateX = useSpring(useTransform(my, [-0.5, 0.5], [10, -10]), { stiffness: 200, damping: 20 });
    const rotateY = useSpring(useTransform(mx, [-0.5, 0.5], [-10, 10]), { stiffness: 200, damping: 20 });

    const handleCardMove = (e) => {
        const rect = cardRef.current.getBoundingClientRect();
        mx.set((e.clientX - rect.left) / rect.width - 0.5);
        my.set((e.clientY - rect.top) / rect.height - 0.5);
    };

    const resetCard = () => {
        mx.set(0);
        my.set(0);
    };

    return (
        <header id='home'>
            <div className="container header__container">
                <div className="header__content">
                    <p className="eyebrow">Cybersecurity Engineer &amp; Developer</p>
                    <h1 className="header__title">
                        I secure systems<br />
                        <span className="gradient-text">and build the rest.</span>
                    </h1>
                    <p className="header__desc">
                        I find what's broken before attackers do, then build the
                        software and infrastructure that keeps it that way.
                    </p>
                    <CTA />
                </div>

                <div className="header__visual" aria-hidden="true">
                    <motion.div
                        className="visual-blob"
                        animate={{ rotate: [0, 6, 0] }}
                        transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
                    />
                    <motion.div
                        ref={cardRef}
                        className="visual-glass"
                        onMouseMove={handleCardMove}
                        onMouseLeave={resetCard}
                        initial={{ y: 10, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        transition={{ duration: 0.8, delay: 0.3 }}
                        style={{ rotateX, rotateY, transformPerspective: 800 }}
                    >
                        <div className="visual-glass-row">
                            <span className="dot dot-live" />
                            <span>Systems monitored</span>
                        </div>
                        <div className="visual-stat">99.9%</div>
                        <div className="visual-caption">Uptime across audited infrastructure</div>
                    </motion.div>
                </div>
            </div>
        </header>
    );
};

export default Header;
