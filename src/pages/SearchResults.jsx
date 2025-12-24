import React, { useEffect, useState } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import FlightCard from '../components/FlightCard';
import { searchFlights } from '../data/mockFlights';
import '../styles/SearchResults.css';

const SearchResults = () => {
    const [searchParams] = useSearchParams();
    const [flights, setFlights] = useState([]);
    const [loading, setLoading] = useState(true);

    const from = searchParams.get('from') || '';
    const to = searchParams.get('to') || '';
    const date = searchParams.get('date') || '';

    useEffect(() => {
        // Simulate API call
        setLoading(true);
        setTimeout(() => {
            const results = searchFlights(from, to);
            setFlights(results);
            setLoading(false);
        }, 1000);
    }, [from, to]);

    const navigate = useNavigate();

    const handleBook = (flight) => {
        navigate('/booking', { state: { flight } });
    };

    return (
        <div className="search-results-page container">
            <div className="results-header glass-panel">
                <h2>
                    {from ? from : 'Anywhere'}
                    <span className="arrow"> → </span>
                    {to ? to : 'Anywhere'}
                </h2>
                <p className="results-meta">
                    {date ? new Date(date).toLocaleDateString() : 'Any date'} • {flights.length} Flights found
                </p>
            </div>

            <div className="results-list">
                {loading ? (
                    <div className="loading-state text-center">
                        <div className="spinner"></div>
                        <p>Searching best flights...</p>
                    </div>
                ) : flights.length > 0 ? (
                    flights.map(flight => (
                        <FlightCard key={flight.id} flight={flight} onBook={handleBook} />
                    ))
                ) : (
                    <div className="no-results glass-panel text-center">
                        <h3>No flights found</h3>
                        <p>Try searching for JFK to LHR or LHR to DXB</p>
                    </div>
                )}
            </div>
        </div>
    );
};

export default SearchResults;
