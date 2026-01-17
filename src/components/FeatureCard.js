import { observerOptions } from '/src/utils/helpers.js';

const { useEffect, useRef } = React;

function FeatureCard({ title, description }) {
    const cardRef = useRef(null);

    useEffect(() => {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                }
            });
        }, observerOptions);

        if (cardRef.current) {
            cardRef.current.style.opacity = '0';
            cardRef.current.style.transform = 'translateY(20px)';
            cardRef.current.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
            observer.observe(cardRef.current);
        }

        return () => {
            if (cardRef.current) {
                observer.unobserve(cardRef.current);
            }
        };
    }, []);

    return (
        <div className="feature-card" ref={cardRef}>
            <h3>{title}</h3>
            <p>{description}</p>
        </div>
    );
}

export default FeatureCard;
