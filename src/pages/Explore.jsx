import React from 'react';
import DestinationCard from '../components/DestinationCard';
import '../styles/FeaturedDestinations.css';

const destinations = [
    {
        id: 1,
        city: 'Paris',
        country: 'France',
        price: 450,
        rating: 4.8,
        image: 'https://images.unsplash.com/photo-1499856871958-5b9627545d1a?q=80&w=2020&auto=format&fit=crop'
    },
    {
        id: 2,
        city: 'Tokyo',
        country: 'Japan',
        price: 850,
        rating: 4.9,
        image: 'https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?q=80&w=1988&auto=format&fit=crop'
    },
    {
        id: 3,
        city: 'New York',
        country: 'USA',
        price: 320,
        rating: 4.7,
        image: 'https://images.unsplash.com/photo-1534430480872-3498386e7856?q=80&w=2000&auto=format&fit=crop'
    },
    {
        id: 4,
        city: 'Dubai',
        country: 'UAE',
        price: 600,
        rating: 4.9,
        image: 'https://images.unsplash.com/photo-1546412414-e1885259563a?q=80&w=2000&auto=format&fit=crop'
    },
    {
        id: 5,
        city: 'London',
        country: 'UK',
        price: 400,
        rating: 4.8,
        image: 'https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?q=80&w=2070&auto=format&fit=crop'
    },
    {
        id: 6,
        city: 'Sydney',
        country: 'Australia',
        price: 1100,
        rating: 4.7,
        image: 'https://images.unsplash.com/photo-1506973035872-a4ec16b8e8d9?q=80&w=2070&auto=format&fit=crop'
    }
];

const Explore = () => {
    return (
        <div className="explore-page">
            <section className="featured-section container" style={{ paddingTop: '120px' }}>
                <div className="section-header">
                    <h2 className="section-title">Popular Destinations</h2>
                    <p style={{ color: 'var(--color-text-muted)' }}>Explore the world's most beautiful places</p>
                </div>

                <div className="destinations-grid">
                    {destinations.map(dest => (
                        <DestinationCard key={dest.id} {...dest} />
                    ))}
                </div>
            </section>
        </div>
    );
};

export default Explore;
