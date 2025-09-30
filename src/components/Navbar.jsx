// src/components/Navbar.js

import logo from '../assets/logo.svg';
import { useState } from 'react';
import { FaSearch, FaShoppingCart, FaUser, FaEllipsisV } from 'react-icons/fa';
import { Link } from "react-router-dom";

import '../styles/navbar.css';

const Navbar = () => {
    const [isAccountDropdownOpen, setIsAccountDropdownOpen] = useState(false);
    const [isMoreDropdownOpen, setIsMoreDropdownOpen] = useState(false);

    // FIX: Removed console.log(isAccountDropdownOpen) as it shows the old state.
    const handleMouseEnterAccount = () => {
        setIsAccountDropdownOpen(true);
        console.log("Account Dropdown: open"); // Logs action, not state value
    };
    
    const handleMouseLeaveAccount = () => {
        setIsAccountDropdownOpen(false);
        console.log("Account Dropdown: close");
    };
    
    const handleMouseEnterMore = () => { setIsMoreDropdownOpen(true); };
    const handleMouseLeaveMore = () => { setIsMoreDropdownOpen(false); };

    return (
        <div className="navbar">
            <div className="navbar-container">
                {/* Logo Section */}
                <div className="logo-section">
                    <a href="#" className="flipkart-logo">
                        <img src={logo} alt="Flipkart" />
                    </a>
                </div>

                {/* Search Bar Section */}
                <div className="search-bar-container">
                    <FaSearch className="search-icon" />
                    <input
                        type="text"
                        placeholder="Search for Products, Brands and More"
                        className="search-input"
                    />
                </div>

                {/* Nav Links Section */}
                <div className="nav-links">
                    {/* Account Dropdown */}
                    <div
                        className="nav-link-with-dropdown" 
                        onMouseEnter={handleMouseEnterAccount}
                        onMouseLeave={handleMouseLeaveAccount}
                    >
                        <div className="nav-link dropdown-toggle">
                            <FaUser className="nav-icon" />
                            <span>Account</span>
                        </div>
                        {isAccountDropdownOpen && (
                            <ul className="dropdown-menu bg-dark">
                                <li>My Profile</li>
                                <li>Orders</li>
                                <li>Wishlist</li>
                                <li>Logout</li>
                            </ul>
                        )}
                    </div>

                    {/* Cart Link */}
                    <div className="nav-link">
                        <Link to="/cart" className="nav-link d-flex align-items-center">
                            <FaShoppingCart className="nav-icon" />
                            <span className="ms-1">Cart</span>
                        </Link>
                    </div>

                    {/* Three Dots Dropdown */}
                    <div
                        className="nav-link-with-dropdown" 
                        onMouseEnter={handleMouseEnterMore}
                        onMouseLeave={handleMouseLeaveMore}
                    >
                        <div className="nav-link dropdown-toggle">
                            <FaEllipsisV className="nav-icon" />
                        </div>
                        {isMoreDropdownOpen && (
                            <ul className="dropdown-menu right-aligned">
                                <li>Notifications</li>
                                <li>Customer Care</li>
                                <li>Customer Care</li>
                            </ul>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Navbar;