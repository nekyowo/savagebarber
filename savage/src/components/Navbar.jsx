import React, { useState } from 'react'

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false)

    return (
        <nav className="navbar">
            <div className="container nav-container">
                <a href="#" className="logo">SAVAGE BARBER</a>

                <div className={`nav-links ${isOpen ? 'active' : ''}`}>
                    <a href="#services" onClick={() => setIsOpen(false)}>Services</a>
                    <a href="#location" onClick={() => setIsOpen(false)}>Location</a>
                    <a href="#contact" onClick={() => setIsOpen(false)}>Contact</a>
                    <a href="#book" className="btn btn-sm">Book Now</a>
                </div>

                <button className="menu-toggle" onClick={() => setIsOpen(!isOpen)}>
                    {isOpen ? '✕' : '☰'}
                </button>
            </div>
        </nav>
    )
}

export default Navbar
