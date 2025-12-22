import React from "react";
import { FaInstagram, FaLinkedin, FaGithub } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";

function Footer() {
    return (
        <footer className="footer-section">
            <div className="footer-container">
                <div className="footer-column">
                    <h3>About</h3>
                    <ul>
                        <li>Contact Us</li>
                        <li>Ecommerce</li>
                        <li>Project Info</li>
                        <li>Hardik Tyagi Portfolio</li>
                    </ul>
                </div>

                <div className="footer-column">
                    <h3>Help</h3>
                    <ul>
                        <li>FAQ</li>
                        <li>Support</li>
                        <li>Report Issue</li>
                    </ul>
                </div>

                <div className="footer-column">
                    <h3>Consumer Policy</h3>
                    <ul>
                        <li>Terms of Use</li>
                        <li>Privacy Policy</li>
                        <li>Refund & Returns</li>
                    </ul>
                </div>

                <div className="footer-column">
                    <h3>Contact Us</h3>
                    <ul>
                        <li>Email: hardik@example.com</li>
                        <li>Phone: +91-XXXXXXXXXX</li>
                        <li>Address: Faridabad, India</li>
                    </ul>
                </div>

                <div className="footer-column">
                    <h3>Social Media</h3>
                    <ul className="social-icons">
                        <li><a href="https://twitter.com" target="_blank" rel="noreferrer" className="social-icon">X(Twitter)<FaXTwitter /></a></li>
                        <li><a href="https://instagram.com" target="_blank" rel="noreferrer" className="social-icon">Instagram<FaInstagram /></a></li>
                        <li><a href="https://linkedin.com" target="_blank" rel="noreferrer" className="social-icon">LinkedIn<FaLinkedin /></a></li>
                        <li><a href="https://github.com" target="_blank" rel="noreferrer" className="social-icon">GitHub<FaGithub /></a></li>
                    </ul>
                </div>
            </div>

            <div className="footer-payments">
                <hr />
                <div className="payments-container">
                    <p>We Accept:</p>
                    <div className="payment-icon">
                        <img src="/images/paymentlogo.svg" alt="Visa" />
                    </div>
                </div>
                <p className="copyright">© 2025 ShopEasy.com By Hardik Tyagi. All rights reserved.</p>
            </div>
        </footer>
    );
}

export default Footer;