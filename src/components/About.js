import FeatureCard from '/src/components/FeatureCard.js';

function About() {
    const features = [
        { title: 'Responsive', description: 'Werkt op alle apparaten' },
        { title: 'Modern', description: 'Gebruikt moderne web technologieën' },
        { title: 'Eenvoudig', description: 'Schoon en simpel design' }
    ];

    return (
        <section id="about" className="about">
            <div className="container">
                <h2>Over deze website</h2>
                <p>Dit is een demo website om te testen. De website heeft een moderne, responsive design.</p>
                <div className="features">
                    {features.map((feature, index) => (
                        <FeatureCard 
                            key={index}
                            title={feature.title}
                            description={feature.description}
                        />
                    ))}
                </div>
            </div>
        </section>
    );
}

export default About;
