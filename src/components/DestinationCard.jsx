import React from 'react';
import { useNavigate } from 'react-router-dom';
import '../styles/FeaturedDestinations.css';

const DestinationCard = ({ image, city, country, price, rating }) => {
    const navigate = useNavigate();

    const handleBook = () => {
        navigate(`/flights?to=${city}`);
    };

    return (
        <div className="destination-card glass-panel">
            <div className="card-image-wrapper">
                <img src={image} alt={`Flight to ${city}`} className="card-image" />
                <div className="card-rating">
                    <span>★</span> {rating}
                </div>
            </div>

            <div className="card-content">
                <div className="flex justify-between items-center mb-2">
                    <h3 className="card-city">{city}</h3>
                    <span className="card-price">${price}</span>
                </div>
                <p className="card-country">{country}</p>

                <button className="btn btn-primary w-full mt-4" onClick={handleBook}>Book Flight</button>
            </div>
        </div>
    );
};

export default DestinationCard;
