import Navigation from '/src/components/Navigation.js';
import Hero from '/src/components/Hero.js';
import About from '/src/components/About.js';
import ContactForm from '/src/components/ContactForm.js';
import Footer from '/src/components/Footer.js';

function App() {
    return (
        <React.Fragment>
            <Navigation />
            <main>
                <Hero />
                <About />
                <ContactForm />
            </main>
            <Footer />
        </React.Fragment>
    );
}

export default App;
