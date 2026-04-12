import { Link } from 'react-router-dom';
import './Home.css';

const Home = () => {
    return (
        <div className="home-container">
            <section className="hero">
                <div className="hero-content">
                    <p className="hero-prefix">Hello, World. I am</p>
                    <h1 className="hero-title glitch" data-text="DINESH KUMAR">DINESH KUMAR</h1>
                    <h2 className="hero-subtitle">CYBERSECURITY ANALYST & DEVELOPER</h2>
                    <p className="hero-desc">
                        Securing digital frontiers and building robust systems.
                        Enter the terminal to explore my capabilities.
                    </p>
                    <div className="hero-actions">
                        <Link to="/terminal" className="cyber-btn">
                            INIT_TERMINAL_SESSION
                        </Link>
                        <Link to="/contact" className="cyber-btn secondary-btn">
                            CONTACT_PROTOCOL
                        </Link>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Home;
