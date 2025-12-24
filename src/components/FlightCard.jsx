import React from 'react';
import '../styles/FlightCard.css';

const FlightCard = ({ flight, onBook }) => {
    return (
        <div className="flight-card glass-panel flex flex-col md:flex-row items-center justify-between gap-md">
            <div className="flight-info-main flex items-center gap-md">
                <div className="airline-logo-placeholder">
                    {/* Using text fallback if image is just placeholder */}
                    <span className="airline-initial">{flight.airline[0]}</span>
                </div>
                <div>
                    <h4 className="airline-name">{flight.airline}</h4>
                    <p className="flight-number">{flight.flightNumber}</p>
                </div>
            </div>

            <div className="flight-route flex items-center gap-lg">
                <div className="route-point text-center">
                    <span className="time">{flight.departureTime}</span>
                    <span className="code">{flight.from}</span>
                </div>

                <div className="route-line flex flex-col items-center">
                    <span className="duration">{flight.duration}</span>
                    <div className="line-graphic">
                        <span className="dot start"></span>
                        <span className="plane-icon">✈</span>
                        <span className="dot end"></span>
                    </div>
                    <span className="stops">{flight.stops === 0 ? 'Direct' : `${flight.stops} Stop`}</span>
                </div>

                <div className="route-point text-center">
                    <span className="time">{flight.arrivalTime}</span>
                    <span className="code">{flight.to}</span>
                </div>
            </div>

            <div className="flight-price-action flex flex-col items-center gap-sm">
                <span className="price">${flight.price}</span>
                <button className="btn btn-primary" onClick={() => onBook(flight)}>Select</button>
            </div>
        </div>
    );
};

export default FlightCard;
