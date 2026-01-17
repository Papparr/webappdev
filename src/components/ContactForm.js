import { EMAILJS_CONFIG } from '/src/utils/config.js';

const { useState } = React;

function ContactForm() {
    const [formData, setFormData] = useState({
        user_name: '',
        user_email: '',
        message: ''
    });
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [message, setMessage] = useState({ text: '', type: '' });

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsSubmitting(true);
        setMessage({ text: '', type: '' });

        try {
            if (typeof emailjs !== 'undefined') {
                await emailjs.send(
                    EMAILJS_CONFIG.SERVICE_ID,
                    EMAILJS_CONFIG.TEMPLATE_ID,
                    {
                        to_email: EMAILJS_CONFIG.RECIPIENT_EMAIL,
                        from_name: formData.user_name,
                        from_email: formData.user_email,
                        message: formData.message,
                        reply_to: formData.user_email
                    }
                );
            } else {
                throw new Error('EmailJS not loaded');
            }

            setMessage({ 
                text: '✓ Bericht succesvol verzonden!', 
                type: 'success' 
            });
            setFormData({
                user_name: '',
                user_email: '',
                message: ''
            });

            setTimeout(() => {
                setMessage({ text: '', type: '' });
            }, 5000);
        } catch (error) {
            console.error('EmailJS Error:', error);
            setMessage({ 
                text: '✗ Er is een fout opgetreden. Probeer het later opnieuw.', 
                type: 'error' 
            });

            setTimeout(() => {
                setMessage({ text: '', type: '' });
            }, 5000);
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <section id="contact" className="contact">
            <div className="container">
                <h2>Contact</h2>
                <form id="contactForm" onSubmit={handleSubmit}>
                    <input
                        type="text"
                        name="user_name"
                        placeholder="Naam"
                        value={formData.user_name}
                        onChange={handleChange}
                        required
                    />
                    <input
                        type="email"
                        name="user_email"
                        placeholder="Email"
                        value={formData.user_email}
                        onChange={handleChange}
                        required
                    />
                    <textarea
                        name="message"
                        placeholder="Bericht"
                        rows="5"
                        value={formData.message}
                        onChange={handleChange}
                        required
                    />
                    <button type="submit" disabled={isSubmitting}>
                        {isSubmitting ? 'Verzenden...' : 'Verstuur'}
                    </button>
                    {message.text && (
                        <div 
                            id="form-message" 
                            style={{
                                display: 'block',
                                color: message.type === 'success' ? '#4caf50' : '#f44336'
                            }}
                        >
                            {message.text}
                        </div>
                    )}
                </form>
            </div>
        </section>
    );
}

export default ContactForm;
