// @ts-nocheck
import BackgroundEffect from './BackgroundEffect';
import CursorGlow from './CursorGlow';
import Navbar from './Navbar';
import Footer from './Footer';

const Layout = ({ children }) => {
    return (
        <>
            <BackgroundEffect />
            <CursorGlow />
            <Navbar />
            {children}
            <Footer />
        </>
    );
};

export default Layout;
