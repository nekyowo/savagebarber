import React from 'react'

const Footer = () => {
    return (
        <footer className="footer">
            <div className="container">
                <div className="footer-content">
                    <p>&copy; {new Date().getFullYear()} Savage Barber Budapest. All rights reserved.</p>
                    <div className="socials">
                        <a href="#">Instagram</a>
                        <a href="#">Facebook</a>
                        <a href="#">TikTok</a>
                    </div>
                </div>
            </div>
        </footer>
    )
}

export default Footer
