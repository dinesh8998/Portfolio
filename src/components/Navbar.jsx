import { Link } from 'react-router-dom';
import './Navbar.css';

const Navbar = () => {
    return (
        <nav className="navbar glass-panel">
            <div className="navbar-brand">
                <Link to="/">
                    <span className="brand-prefix">DEF_</span>
                    PORTFOLIO
                </Link>
            </div>
            <ul className="navbar-links">
                <li><Link to="/" className="nav-link">Home</Link></li>
                <li><Link to="/about" className="nav-link">About</Link></li>
                <li><Link to="/projects" className="nav-link">Projects</Link></li>
                <li><Link to="/terminal" className="nav-link alert-link">Terminal_Access</Link></li>
            </ul>
        </nav>
    );
};

export default Navbar;
