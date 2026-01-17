function Hero() {
    const showMessage = () => {
        alert('Bedankt voor het klikken! Dit is een test website.');
    };

    return (
        <section id="home" className="hero">
            <div className="hero-content">
                <h1>Welkom bij mijn Test Website</h1>
                <p>Dit is een eenvoudige test website gemaakt met React</p>
                <button className="cta-button" onClick={showMessage}>Klik hier!</button>
            </div>
        </section>
    );
}

export default Hero;
