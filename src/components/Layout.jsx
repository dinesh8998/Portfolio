import { Outlet, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import PageTransition from './PageTransition';
import Navbar from './Navbar';
import BackgroundEffect from './BackgroundEffect';

import ParallaxBackground from './ParallaxBackground';

const Layout = () => {
    const location = useLocation();
    return (
        <>
            <BackgroundEffect />
            <div className="scanlines" />
            <Navbar />
            <main className="container" style={{ marginTop: '2rem' }}>
                <AnimatePresence mode="wait">
                    <PageTransition key={location.pathname}>
                        <Outlet />
                    </PageTransition>
                </AnimatePresence>
            </main>
            <footer style={{
                textAlign: 'center',
                padding: '2rem',
                color: 'var(--text-secondary)',
                fontFamily: 'var(--font-mono)',
                fontSize: '0.8rem',
                borderTop: '1px solid var(--primary-dim)',
                marginTop: '4rem'
            }}>
                <p>SYSTEM.OP_STATUS: NOMINAL // © 2025</p>
            </footer>
        </>
    );
};

export default Layout;
