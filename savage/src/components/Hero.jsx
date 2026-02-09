import React from 'react'

const Hero = () => {
    return (
        <section id="hero" className="hero">
            <div className="hero-content container">
                <h1>Master Barbering <br /><span className="text-accent">in Budapest</span></h1>
                <p className="subtitle">Premium grooming experience on Teréz körút.</p>
                <a href="#book" className="btn btn-lg">Book Appointment</a>
            </div>

            <div className="hero-overlay"></div>
        </section>
    )
}

export default Hero
