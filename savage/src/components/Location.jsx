import React from 'react'

const Location = () => {
    return (
        <section id="location" className="location">
            <div className="container location-container">
                <div className="location-info">
                    <h2>Visit Us</h2>
                    <div className="info-block">
                        <h3>Address</h3>
                        <p>Teréz körút 42</p>
                        <p>Budapest, 1067</p>
                        <p>Hungary</p>
                    </div>

                    <div className="info-block">
                        <h3>Hours</h3>
                        <p>Mon - Fri: 10:00 - 20:00</p>
                        <p>Saturday: 09:00 - 16:00</p>
                        <p>Sunday: Closed</p>
                    </div>

                    <div className="info-block">
                        <h3>Contact</h3>
                        <p>+36 30 123 4567</p>
                        <p>info@savagebarber.hu</p>
                    </div>
                </div>

                <div className="map-container">
                    <iframe
                        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2695.636652876646!2d19.060155376846934!3d47.50953497118128!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x4741dc737036665d%3A0x63345d1544464c8c!2zVGVyw6l6IGtydC4sIEJ1ZGFwZXN0!5e0!3m2!1sen!2shu!4v1709664639947!5m2!1sen!2shu"
                        width="100%"
                        height="100%"
                        style={{ border: 0 }}
                        allowFullScreen=""
                        loading="lazy"
                        referrerPolicy="no-referrer-when-downgrade"
                        title="Barber Shop Location"
                    ></iframe>
                </div>
            </div>
        </section>
    )
}

export default Location
