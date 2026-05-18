import React from 'react';
import { Link } from 'react-router-dom';
import { FaExclamationCircle } from 'react-icons/fa';
import './NotFound.css';

const NotFound = () => {
  return (
    <div className="not-found-page page-wrapper container">
      <div className="bg-blob blob-1"></div>
      
      <div className="not-found-content card glass animate-fade-up">
        <FaExclamationCircle size={80} className="not-found-icon animate-pulse-hover" />
        <h1 className="not-found-title">404</h1>
        <p className="not-found-subtitle">Oops! The page you're looking for doesn't exist or has been moved.</p>
        <Link to="/" className="btn btn-primary not-found-btn btn-click-effect hover-lift">
          Back to Home
        </Link>
      </div>
    </div>
  );
};

export default NotFound;
