export const mockFlights = [
    {
        id: 'f1',
        airline: 'AeroAir',
        logo: 'https://images.unsplash.com/photo-1542296332-2e44a991696e?q=80&w=100&auto=format&fit=crop', // Placeholder
        flightNumber: 'AA101',
        from: 'JFK',
        fromCity: 'New York',
        to: 'LHR',
        toCity: 'London',
        departureTime: '18:00',
        arrivalTime: '06:00',
        duration: '7h 00m',
        price: 450,
        stops: 0
    },
    {
        id: 'f2',
        airline: 'SkyWays',
        logo: 'https://images.unsplash.com/photo-1559828889-13bec4d73286?q=80&w=100&auto=format&fit=crop', // Placeholder
        flightNumber: 'SW202',
        from: 'JFK',
        fromCity: 'New York',
        to: 'LHR',
        toCity: 'London',
        departureTime: '20:30',
        arrivalTime: '08:45',
        duration: '7h 15m',
        price: 360,
        stops: 1
    },
    {
        id: 'f3',
        airline: 'GlobalFly',
        logo: 'https://images.unsplash.com/photo-1520697830682-8bc9d2b2c9ad?q=80&w=100&auto=format&fit=crop',
        flightNumber: 'GF555',
        from: 'LHR',
        fromCity: 'London',
        to: 'DXB',
        toCity: 'Dubai',
        departureTime: '09:00',
        arrivalTime: '19:00',
        duration: '7h 00m',
        price: 580,
        stops: 0
    },
    {
        id: 'f4',
        airline: 'RoyalJet',
        logo: 'https://images.unsplash.com/photo-1534065609653-b0ac79930ce2?q=80&w=100&auto=format&fit=crop',
        flightNumber: 'RJ999',
        from: 'JFK',
        fromCity: 'New York',
        to: 'DXB',
        toCity: 'Dubai',
        departureTime: '14:00',
        arrivalTime: '08:00',
        duration: '13h 00m',
        price: 900,
        stops: 0
    },
    {
        id: 'f5',
        airline: 'EconAir',
        logo: 'https://images.unsplash.com/photo-1562916174-a035a740751e?q=80&w=100&auto=format&fit=crop',
        flightNumber: 'EA333',
        from: 'JFK',
        fromCity: 'New York',
        to: 'LHR',
        toCity: 'London',
        departureTime: '06:00',
        arrivalTime: '18:30',
        duration: '7h 30m',
        price: 320,
        stops: 1
    },
    {
        id: 'f6',
        airline: 'AirFrance',
        logo: 'https://images.unsplash.com/photo-1542296332-2e44a991696e?q=80&w=100&auto=format&fit=crop',
        flightNumber: 'AF505',
        from: 'JFK',
        fromCity: 'New York',
        to: 'CDG',
        toCity: 'Paris',
        departureTime: '17:00',
        arrivalTime: '06:30',
        duration: '7h 30m',
        price: 520,
        stops: 0
    },
    {
        id: 'f7',
        airline: 'JapanAir',
        logo: 'https://images.unsplash.com/photo-1559828889-13bec4d73286?q=80&w=100&auto=format&fit=crop',
        flightNumber: 'JA888',
        from: 'SFO',
        fromCity: 'San Francisco',
        to: 'HND',
        toCity: 'Tokyo',
        departureTime: '11:00',
        arrivalTime: '14:30',
        duration: '11h 30m',
        price: 950,
        stops: 0
    }
];

export const searchFlights = (from, to) => {
    // Simple filter logic
    if (!from && !to) return mockFlights;

    return mockFlights.filter(flight => {
        const matchFrom = from ?
            flight.from.toLowerCase().includes(from.toLowerCase()) ||
            flight.fromCity.toLowerCase().includes(from.toLowerCase()) : true;

        const matchTo = to ?
            flight.to.toLowerCase().includes(to.toLowerCase()) ||
            flight.toCity.toLowerCase().includes(to.toLowerCase()) : true;

        return matchFrom && matchTo;
    });
};
