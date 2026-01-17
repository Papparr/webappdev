// EmailJS Configuration
export const EMAILJS_CONFIG = {
    PUBLIC_KEY: 'LZhCso-oB2SxL1X3V',
    SERVICE_ID: 'service_dzutr9m',
    TEMPLATE_ID: 'LZhCso-oB2SxL1X3V',
    RECIPIENT_EMAIL: 'michaelpunt19@gmail.com'
};

// Initialize EmailJS
export const initEmailJS = () => {
    if (typeof emailjs !== 'undefined') {
        emailjs.init(EMAILJS_CONFIG.PUBLIC_KEY);
    }
};
