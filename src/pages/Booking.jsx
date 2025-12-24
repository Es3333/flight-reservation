import React, { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import '../styles/Booking.css';

const Booking = () => {
    const location = useLocation();
    const navigate = useNavigate();
    const flight = location.state?.flight;

    const [formData, setFormData] = useState({
        firstName: '',
        lastName: '',
        email: '',
        passport: ''
    });

    if (!flight) {
        return (
            <div className="container" style={{ paddingTop: '120px' }}>
                <div className="glass-panel p-lg text-center">
                    <h2>No flight selected</h2>
                    <button className="btn btn-primary mt-4" onClick={() => navigate('/')}>Return Home</button>
                </div>
            </div>
        );
    }

    const handleSubmit = (e) => {
        e.preventDefault();
        // Mock booking process
        const confirm = window.confirm(`Confirm booking for ${flight.airline} flight ${flight.flightNumber}?`);
        if (confirm) {
            alert('Booking Confirmed! Check your email for details.');
            navigate('/');
        }
    };

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    return (
        <div className="booking-page container">
            <h2 className="page-title">Complete Your Booking</h2>

            <div className="booking-grid">
                <div className="booking-form-section glass-panel">
                    <h3>Passenger Details</h3>
                    <form onSubmit={handleSubmit} className="booking-form">
                        <div className="form-group">
                            <label>First Name</label>
                            <input type="text" name="firstName" required value={formData.firstName} onChange={handleChange} />
                        </div>
                        <div className="form-group">
                            <label>Last Name</label>
                            <input type="text" name="lastName" required value={formData.lastName} onChange={handleChange} />
                        </div>
                        <div className="form-group full-width">
                            <label>Email Address</label>
                            <input type="email" name="email" required value={formData.email} onChange={handleChange} />
                        </div>
                        <div className="form-group full-width">
                            <label>Passport Number</label>
                            <input type="text" name="passport" required value={formData.passport} onChange={handleChange} />
                        </div>

                        <div className="payment-preview mt-4">
                            <h3>Payment</h3>
                            <div className="card-mock">
                                <span>**** **** **** 4242</span>
                                <span className="card-brand">VISA</span>
                            </div>
                        </div>

                        <button type="submit" className="btn btn-primary w-full mt-4">
                            Pay ${flight.price} & Confirm
                        </button>
                    </form>
                </div>

                <div className="booking-summary glass-panel">
                    <h3>Flight Summary</h3>
                    <div className="summary-card">
                        <div className="summary-header">
                            <span className="airline">{flight.airline}</span>
                            <span className="fl-num">{flight.flightNumber}</span>
                        </div>
                        <div className="summary-route">
                            <div className="point">
                                <span className="time">{flight.departureTime}</span>
                                <span className="code">{flight.from}</span>
                            </div>
                            <div className="arrow">→</div>
                            <div className="point">
                                <span className="time">{flight.arrivalTime}</span>
                                <span className="code">{flight.to}</span>
                            </div>
                        </div>
                        <div className="summary-details">
                            <span>Date: {new Date().toLocaleDateString()}</span>
                            <span>Duration: {flight.duration}</span>
                        </div>
                        <div className="summary-total">
                            <span>Total Price</span>
                            <span className="amount">${flight.price}</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Booking;
