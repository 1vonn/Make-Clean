import './footer.css';
import { SiCcleaner } from "react-icons/si";
import { BsTwitterX } from "react-icons/bs";
import { FaInstagram } from "react-icons/fa";
import { FaFacebook } from "react-icons/fa";
import { IoCall } from "react-icons/io5";
import { Link } from 'react-router-dom';
import { SiGmail } from "react-icons/si";

const Footer = () => {
    return (
        <div className="footer-content">
            <div className="footer-items">
                <div className="footer-items-content">
                    <h2><SiCcleaner />
                     MAKE CLEAN</h2>
                </div>
                <p>Professional house cleaning and dish washing services
                from great providers enhancing a clean healthy living environment</p>
            </div>
            <div className="footer-items2">
                <h2>Best Services</h2>
                <p>House cleaning</p>
                <p>Dish washing</p>
                <h3>Follow Us On</h3>
                <div className="footer-icons">
                <a href="https://facebook.com" target="_blank" rel="noopener noreferrer">
                        <FaFacebook />
                    </a>
                    <a href="https://twitter.com" target="_blank" rel="noopener noreferrer">
                        <BsTwitterX />
                    </a>
                    <a href="https://instagram.com" target="_blank" rel="noopener noreferrer">
                        <FaInstagram />
                    </a>
                
                </div>
            </div>
            <div className="footer-items3">
                <h2>Get In Touch</h2>
                <div className="get-intouch">
                    <div className="footer-items-content3">
                        <div className='icon'><IoCall /></div>
                        <h2>Phone</h2>
                        <p>+25498778928</p>
                    </div>
                </div>
                <div className="get-intouch">
                    <div className="footer-items-content3">
                        <div className='icon'><SiGmail /></div>
                        <h2>Email</h2>
                        <p>makeclean@gmail.com</p>
                    </div>
                </div>
            </div>
            <div className='quick-links'>
                <h2>Quick Links</h2>
                <li className='quick-link-item'><Link to="/">Home</Link></li>
                <li className='quick-link-item'><Link to="/aboutus">About Us</Link></li>
            </div>
        </div>
    );
};

export default Footer;
