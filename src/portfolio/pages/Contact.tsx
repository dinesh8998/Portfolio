// @ts-nocheck
import { useRef } from 'react';
import { MdOutlineEmail } from 'react-icons/md';
import Magnetic from '../components/Magnetic';
import { trackSpotlight } from '../utils/spotlight';
import './Contact.css';

const Contact = () => {
    const form = useRef();

    const sendEmail = (e) => {
        e.preventDefault();
        // EmailJS logic would go here
        e.target.reset();
    };

    return (
        <section id='contact' className="section">
            <div className="container contact__container">
                <div className="contact__intro">
                    <p className="eyebrow">Contact</p>
                    <h2 className="section-heading contact__heading">
                        Let's build something<br />secure, together.
                    </h2>
                    <p className="contact__desc">
                        Have a project, an audit request, or just want to talk security?
                        Reach out and I'll get back to you within a day.
                    </p>

                    <a href="mailto:dineshkumar1405.v@gmail.com" className="contact__email">
                        <MdOutlineEmail size={20} />
                        dineshkumar1405.v@gmail.com
                    </a>
                    <a href="tel:+919176867345" className="contact__email">
                        <MdOutlineEmail size={20} />
                        +91 91768 67345
                    </a>
                </div>

                <form ref={form} onSubmit={sendEmail} className="contact__form spotlight" onMouseMove={trackSpotlight}>
                    <div className="form-field">
                        <label>Name</label>
                        <input type="text" name="name" placeholder="Your name" required />
                    </div>
                    <div className="form-field">
                        <label>Email</label>
                        <input type="email" name="email" placeholder="you@example.com" required />
                    </div>
                    <div className="form-field">
                        <label>Message</label>
                        <textarea name="message" rows="4" placeholder="Tell me about your project" required />
                    </div>
                    <Magnetic strength={0.15} fullWidth>
                        <button type="submit" className="btn-pill btn-pill-primary contact__submit">
                            Send message
                        </button>
                    </Magnetic>
                </form>
            </div>
        </section>
    );
};

export default Contact;
