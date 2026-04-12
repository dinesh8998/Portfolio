import { motion } from 'framer-motion';
import CTA from './CTA';
import HeaderSocials from './HeaderSocials';
import './Header.css';
import { BsShieldLock } from 'react-icons/bs';
import avatar from '../assets/avatar.png';

const Header = () => {
    return (
        <header id='home'>
            <div className="container header__container" style={{
                display: 'grid',
                gridTemplateColumns: '1fr 1fr',
                alignItems: 'center',
                height: '100%',
                textAlign: 'left' // Override global centering for this section
            }}>

                {/* Left Side: Text Content */}
                <div className="header__content">
                    <h5 className="mono-heading" style={{ fontSize: '1.2rem', marginBottom: '1rem', color: 'var(--primary-color)' }}>// SYSTEM_READY</h5>
                    <h1 style={{ fontSize: '4rem', lineHeight: '1.1', marginBottom: '1.5rem', fontWeight: '800' }}>
                        Defend <span className="gradient-text">Enterprise</span> <br /> Architecture
                    </h1>
                    <h5 className="text-light" style={{ fontSize: '1.1rem', letterSpacing: '4px', marginBottom: '3rem', textTransform: 'uppercase' }}>
                        SENIOR AI SOC ANALYST
                    </h5>
                    <CTA />

                    <div className="code-snippet" style={{
                        marginTop: '4rem',
                        fontFamily: 'var(--font-mono)',
                        color: 'var(--text-secondary)',
                        fontSize: '1rem'
                    }}>
                        &gt; initiating handshake...<br />
                        &gt; connection established.<br />
                        &gt; access_granted_
                    </div>
                </div>

                {/* Right Side: Floating Profile Card */}
                <div className="header__card" style={{
                    display: 'flex',
                    justifyContent: 'center',
                    perspective: '1000px'
                }}>
                    <motion.div
                        initial={{ rotateY: -20, rotateX: 10 }}
                        animate={{
                            rotateY: [-20, 0, -20],
                            rotateX: [10, 0, 10],
                            y: [0, -20, 0]
                        }}
                        transition={{
                            duration: 6,
                            repeat: Infinity,
                            ease: "easeInOut"
                        }}
                        className="glass-panel"
                        style={{
                            width: '380px',
                            height: '500px',
                            position: 'relative',
                            background: 'rgba(255, 255, 255, 0.03)',
                            border: '1px solid rgba(255, 255, 255, 0.1)',
                            display: 'flex',
                            flexDirection: 'column',
                            justifyContent: 'space-between',
                            padding: '2.5rem'
                        }}
                    >
                        <div className="card-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                            <span style={{ fontSize: '1.5rem', fontWeight: 'bold', letterSpacing: '1px' }}>CREDENTIALS</span>
                            <BsShieldLock size={28} color="var(--primary-color)" />
                        </div>

                        <div className="card-photo" style={{ 
                            width: '130px', 
                            height: '130px', 
                            borderRadius: '50%', 
                            margin: '1.5rem 0', 
                            overflow: 'hidden', 
                            border: '3px solid var(--primary-color)',
                            boxShadow: '0 0 20px var(--primary-variant)'
                        }}>
                            <img src={avatar} alt="Operator Profile" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                        </div>

                        <div className="card-details">
                            <h2 style={{ fontSize: '1.8rem', marginBottom: '0.2rem', textAlign: 'left', color: 'var(--white)' }}>DINESH KUMAR</h2>
                            <small className="mono-heading" style={{ color: 'var(--secondary-color)', letterSpacing: '2px', fontSize: '0.8rem' }}>Role: SENIOR AI SOC ANALYST</small>

                            <div className="card-stats" style={{ display: 'flex', gap: '2rem', marginTop: '2rem' }}>
                                <div>
                                    <small className="text-light">Level</small>
                                    <h4 style={{ color: 'var(--primary-color)', textAlign: 'left', fontSize: '1.2rem' }}>Senior</h4>
                                </div>
                                <div>
                                    <small className="text-light">Certification</small>
                                    <h4 style={{ color: 'var(--white)', textAlign: 'left', fontSize: '1.0rem' }}>CEH / FCP / CCNA</h4>
                                </div>
                            </div>
                        </div>

                        <div className="card-footer" style={{ fontFamily: 'var(--font-mono)', fontSize: '0.9rem', color: 'rgba(255,255,255,0.4)', marginTop: '1rem' }}>
                            ID: 0x8F4A...B2C9
                        </div>
                    </motion.div>
                </div>
            </div>
        </header>
    );
};

export default Header;
