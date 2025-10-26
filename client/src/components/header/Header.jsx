import './header.css';
import { Link, useNavigate } from 'react-router-dom';
import { SiCcleaner } from "react-icons/si";
import useAuthStore from '../../pages/Zustand/authStore.js'; // Use Auth Store

const Header = () => {
    const { isLoggedIn, role, logout } = useAuthStore(); // Zustand Auth Store
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate("/");
    };

    return (
        <header>
            <div className='header-content'>
                <h2><SiCcleaner /> MAKE CLEAN</h2>
                <nav className='header-nav'>
                    <ol className='header-nav-content'>
                        {/* Show Home & About Us only if NOT logged in */}
                        {!isLoggedIn && (
                            <>
                                <li className='header-nav-item'><Link to="/">Home</Link></li>
                                <li className='header-nav-item'><Link to="/aboutus">About Us</Link></li>
                            </>
                        )}

                        {/* Show Admin Panel if admin is logged in */}
                        {isLoggedIn && role === "admin" && (
                            
                            <li className='header-nav-item'><Link to="/admin">Admin</Link></li>
                        )}

                        {/* Show customer-specific links if logged in as customer */}
                        {isLoggedIn && role === "customer" && (
                            <>
                                <li className='header-nav-item'><Link to="/services">Services</Link></li>
                                <li className='header-nav-item'><Link to="/myprofile">Profile</Link></li>
                                <li className='header-nav-item'><Link to="/order">Orders</Link></li>
                                <li className='header-nav-item'><Link to="/ratedservices">Rated Services</Link></li>
                            </>
                        )}

                        {/* Show service provider dashboard if logged in as service provider */}
                        {isLoggedIn && role === "serviceprovider" && (
                            
                            <li className='header-nav-item'><Link to="/serviceprovider">Service Provider</Link></li>
                           
                            
                        )}

                        {/* Show Logout button only when logged in */}
                        {isLoggedIn && (
                            
                            <li className='header-nav-item'>
        
                                <button className="logout-btn" onClick={handleLogout}>Logout</button>
                            </li>
                        
                        )}
                    </ol>
                </nav>
            </div>
        </header>
    );
};

export default Header;
