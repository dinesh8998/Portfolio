import { useRef } from 'react';
import { MdOutlineEmail, MdOutlinePhone } from 'react-icons/md';
import './Contact.css';

const Contact = () => {
    const form = useRef();

    const sendEmail = (e) => {
        e.preventDefault();
        // EmailJS logic would go here
        e.target.reset();
    };

    return (
        <section id='contact' style={{
            background: 'var(--theme-orange)',
            padding: '5rem 0',
            color: 'var(--theme-black)'
        }}>
            <div className="container contact__container" style={{
                display: 'grid',
                gridTemplateColumns: '1fr 1fr',
                gap: '4rem',
                alignItems: 'center'
            }}>
                {/* Left: Bold Call to Action */}
                <div className="contact__visuals">
                    <h5 style={{
                        color: 'var(--theme-black)',
                        opacity: 0.7,
                        fontWeight: 'bold',
                        letterSpacing: '2px',
                        marginBottom: '1rem',
                        textAlign: 'left' // Explicit left align
                    }}>
                        // SECURE_COMM_CHANNEL
                    </h5>
                    <h2 style={{
                        fontSize: '3.5rem',
                        lineHeight: '1',
                        fontWeight: '900',
                        marginBottom: '2rem',
                        color: 'var(--theme-black)',
                        textAlign: 'left', // Explicit left align
                        fontFamily: 'var(--font-sans)'
                    }}>
                        SECURE YOUR<br />INFRASTRUCTURE<br />TODAY.
                    </h2>

                    <div className="contact__options" style={{ display: 'flex', gap: '1rem', flexDirection: 'column' }}>
                        <article className="contact__option" style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                            <MdOutlinePhone size={24} />
                            <a href="tel:+919176867345" style={{ fontSize: '1.2rem', fontWeight: 'bold', color: 'var(--theme-black)' }}>
                                +91 9176867345
                            </a>
                        </article>
                        <article className="contact__option" style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                            <MdOutlineEmail size={24} />
                            <a href="mailto:dineshkuma41405.v@gmail.com" style={{ fontSize: '1.0rem', fontWeight: 'bold', color: 'var(--theme-black)' }}>
                                dineshkuma41405.v@gmail.com
                            </a>
                        </article>
                    </div>
                </div>

                {/* Right: Minimalist Dark Form */}
                <form ref={form} onSubmit={sendEmail} style={{
                    background: 'var(--theme-black)',
                    padding: '3rem',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '1.5rem',
                    boxShadow: '20px 20px 0px rgba(0,0,0,0.2)'
                }}>
                    <h3 style={{ color: 'var(--white)', marginBottom: '1rem' }}>Transmit Payload</h3>
                    <input type="text" name='name' placeholder='Codename' required style={{
                        background: 'transparent',
                        border: 'none',
                        borderBottom: '1px solid #333',
                        padding: '1rem 0',
                        color: 'var(--white)'
                    }} />
                    <input type="email" name='email' placeholder='Return Address' required style={{
                        background: 'transparent',
                        border: 'none',
                        borderBottom: '1px solid #333',
                        padding: '1rem 0',
                        color: 'var(--white)'
                    }} />
                    <textarea name="message" rows="4" placeholder='Message Content' required style={{
                        background: 'transparent',
                        border: 'none',
                        borderBottom: '1px solid #333',
                        padding: '1rem 0',
                        color: 'var(--white)',
                        resize: 'none'
                    }}></textarea>
                    <button type='submit' className='btn' style={{
                        marginTop: '1rem',
                        background: 'var(--theme-orange)',
                        color: 'var(--theme-black)',
                        border: 'none',
                        fontWeight: 'bold',
                        width: '100%'
                    }}>
                        INITIATE TRANSFER
                    </button>
                </form>
            </div>

            {/* Pagination / Decorator */}
            <div style={{
                textAlign: 'left',
                paddingLeft: '10%',
                marginTop: '4rem',
                fontFamily: 'monospace',
                color: 'rgba(0,0,0,0.2)',
                fontSize: '2rem',
                fontWeight: 'bold'
            }}>
                /03
            </div>
        </section>
    );
};

export default Contact;
