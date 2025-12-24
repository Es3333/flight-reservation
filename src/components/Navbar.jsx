import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import '../styles/Navbar.css';

const Navbar = () => {
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
            <div className="container flex justify-between items-center">
                <Link to="/" className="nav-logo">
                    Aero<span className="text-accent">Flight</span>
                </Link>

                <div className="nav-links flex items-center gap-md">
                    <Link to="/" className="nav-link">Home</Link>
                    <Link to="/explore" className="nav-link">Explore</Link>
                    <Link to="/flights" className="nav-link">Flights</Link>
                    <Link to="/login" className="btn btn-primary" style={{ padding: '0.5rem 1rem' }}>Sign In</Link>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
