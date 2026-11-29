// @ts-nocheck
import Magnetic from './Magnetic';

const CTA = () => {
    return (
        <div className="cta">
            <Magnetic>
                <a href="#contact" className="btn-pill btn-pill-primary">Get in touch</a>
            </Magnetic>
            <Magnetic strength={0.25}>
                <a href="#portfolio" className="btn-pill btn-pill-secondary">View projects</a>
            </Magnetic>
        </div>
    )
}

export default CTA;
