import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import SearchResults from './pages/SearchResults';
import Booking from './pages/Booking';
import Explore from './pages/Explore';
import './styles/FeaturedDestinations.css';

function App() {
  return (
    <div className="app-container">
      <Navbar />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/explore" element={<Explore />} />
          <Route path="/flights" element={<SearchResults />} />
          <Route path="/booking" element={<Booking />} />
          <Route path="/login" element={<div className="container" style={{ paddingTop: '100px' }}><h2>Login Page</h2></div>} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}

export default App;
