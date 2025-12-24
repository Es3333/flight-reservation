import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import '../styles/Hero.css';

const Hero = () => {
    const [searchParams, setSearchParams] = useState({
        from: '',
        to: '',
        date: '',
        passengers: 1
    });

    const navigate = useNavigate();

    const handleSubmit = (e) => {
        e.preventDefault();
        const query = new URLSearchParams(searchParams).toString();
        navigate(`/flights?${query}`);
    };

    const handleChange = (e) => {
        setSearchParams({ ...searchParams, [e.target.name]: e.target.value });
    };

    return (
        <section className="hero-section flex items-center justify-center">
            <div className="hero-background"></div>
            <div className="hero-overlay"></div>

            <div className="container relative z-10 flex flex-col items-center gap-lg">
                <h1 className="hero-title text-center">
                    Discover your next <br />
                    <span className="text-gradient">adventure</span>
                </h1>

                <p className="hero-subtitle text-center">
                    Experience the world with premium flights at the best prices.
                </p>

                <form onSubmit={handleSubmit} className="search-widget glass-panel flex flex-col gap-md">
                    <div className="search-inputs-grid">
                        <div className="input-group">
                            <label htmlFor="from">From</label>
                            <input
                                type="text"
                                id="from"
                                name="from"
                                placeholder="New York (JFK)"
                                value={searchParams.from}
                                onChange={handleChange}
                            />
                        </div>

                        <div className="input-group">
                            <label htmlFor="to">To</label>
                            <input
                                type="text"
                                id="to"
                                name="to"
                                placeholder="London (LHR)"
                                value={searchParams.to}
                                onChange={handleChange}
                            />
                        </div>

                        <div className="input-group">
                            <label htmlFor="date">Departure</label>
                            <input
                                type="date"
                                id="date"
                                name="date"
                                value={searchParams.date}
                                onChange={handleChange}
                            />
                        </div>

                        <div className="input-group">
                            <label htmlFor="passengers">Travelers</label>
                            <select
                                id="passengers"
                                name="passengers"
                                value={searchParams.passengers}
                                onChange={handleChange}
                            >
                                {[1, 2, 3, 4, 5, 6].map(num => (
                                    <option key={num} value={num}>{num} {num === 1 ? 'Person' : 'People'}</option>
                                ))}
                            </select>
                        </div>
                    </div>

                    <div className="search-actions flex justify-center">
                        <button type="submit" className="btn btn-primary" style={{ width: '100%', maxWidth: '300px' }}>
                            Search Flights
                        </button>
                    </div>
                </form>
            </div>
        </section>
    );
};

export default Hero;
