import React from 'react'

const ServiceItem = ({ title, price, description }) => (
    <div className="service-item">
        <div className="service-header">
            <h3>{title}</h3>
            <span className="price">{price} HUF</span>
        </div>
        <p>{description}</p>
    </div>
)

const Services = () => {
    const services = [
        {
            title: "Classic Haircut",
            price: "6.500",
            description: "Consultation, wash, precision cut, and styling."
        },
        {
            title: "Skin Fade",
            price: "7.000",
            description: "Seamless fade with razor finish."
        },
        {
            title: "Beard Trim & Shape",
            price: "4.500",
            description: "Sculpting with scissors and clipper, finished with oil."
        },
        {
            title: "Hot Towel Shave",
            price: "5.500",
            description: "Traditional straight razor shave with hot towel treatment."
        },
        {
            title: "Full Service Combo",
            price: "10.000",
            description: "Haircut and beard trim complete package."
        }
    ]

    return (
        <section id="services" className="services">
            <div className="container">
                <div className="section-header">
                    <h2>Our Services</h2>
                    <p>Precision cuts and classic shaves.</p>
                </div>

                <div className="services-grid">
                    {services.map((s, index) => (
                        <ServiceItem key={index} {...s} />
                    ))}
                </div>
            </div>
        </section>
    )
}

export default Services
