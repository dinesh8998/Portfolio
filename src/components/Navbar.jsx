import { Link } from 'react-router-dom';
import { HiOutlineDownload } from 'react-icons/hi';
import Magnetic from './Magnetic';
import { useResumeUrl } from '../hooks/useResumeUrl';
import './Navbar.css';

const NAV_ITEMS = [
    { label: 'About', to: '/#about' },
    { label: 'Projects', to: '/#portfolio' },
    { label: 'Certificates', to: '/certifications' },
    { label: 'Contact', to: '/#contact' },
];

const Navbar = () => {
    const { url: resumeUrl } = useResumeUrl();

    return (
        <div className="navbar-wrap">
            <nav className="navbar">
                <Link to="/" className="navbar-brand">Dinesh Kumar</Link>

                <ul className="navbar-links">
                    {NAV_ITEMS.map((item) => (
                        <li key={item.to}>
                            <Link to={item.to} className="nav-link">{item.label}</Link>
                        </li>
                    ))}
                </ul>

                <div className="navbar-actions">
                    {resumeUrl && (
                        <a
                            href={resumeUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="navbar-resume"
                            title="Download résumé"
                        >
                            <HiOutlineDownload />
                            <span>Résumé</span>
                        </a>
                    )}

                    <Magnetic strength={0.25}>
                        <Link to="/#contact" className="btn-pill btn-pill-primary navbar-cta">
                            Get in touch
                        </Link>
                    </Magnetic>
                </div>
            </nav>
        </div>
    );
};

export default Navbar;
