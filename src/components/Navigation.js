import { smoothScrollTo } from '/src/utils/helpers.js';

const { useState } = React;

function Navigation() {
    const handleNavClick = (e, targetId) => {
        e.preventDefault();
        smoothScrollTo(targetId);
    };

    return (
        <header>
            <nav>
                <div className="logo">Test Site</div>
                <ul className="nav-links">
                    <li><a href="#home" onClick={(e) => handleNavClick(e, '#home')}>Home</a></li>
                    <li><a href="#about" onClick={(e) => handleNavClick(e, '#about')}>Over</a></li>
                    <li><a href="#over-mij" onClick={(e) => handleNavClick(e, '#over-mij')}>Over ons</a></li>
                    <li><a href="#contact" onClick={(e) => handleNavClick(e, '#contact')}>Contact</a></li>
                </ul>
            </nav>
        </header>
    );
}

export default Navigation;
