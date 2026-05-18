import React from 'react';
import { FaSearch } from 'react-icons/fa';
import './SearchBar.css';

const SearchBar = ({ searchQuery, setSearchQuery }) => {
  return (
    <div className="search-bar">
      <div className="search-input-wrapper glass">
        <FaSearch className="search-icon" size={20} />
        <input 
          type="text" 
          placeholder="Search internships, skills, or companies..." 
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="search-input"
        />
        <button className="btn btn-primary search-btn">Search</button>
      </div>
    </div>
  );
};

export default SearchBar;
