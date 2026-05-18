import React from 'react';
import './Loader.css';

const Loader = () => {
  return (
    <div className="premium-loader-container animate-fade-in">
      <div className="premium-loader">
        <div className="dot"></div>
        <div className="dot delay-100"></div>
        <div className="dot delay-200"></div>
      </div>
      <p className="loader-text text-gradient">Loading...</p>
    </div>
  );
};

export default Loader;
