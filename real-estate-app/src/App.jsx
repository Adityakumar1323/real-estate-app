// src/App.jsx
import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import HomePage from './pages/HomePage';
import LoginPage from './pages/LoginPage';
import SignupPage from './pages/SignupPage';
import PropertyListingPage from './pages/PropertyListingPage';


const App = () => {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/signup" element={<SignupPage />} />
        {/* Routes for property listings. The 'type' param can be used for filtering */}
        <Route path="/properties" element={<PropertyListingPage />} />
        <Route path="/properties/:type" element={<PropertyListingPage />} />
      </Routes>
    </Router>
  );
};

export default App;