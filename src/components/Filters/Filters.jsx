import React from 'react';
import './Filters.css';

const Filters = ({ filters, setFilters }) => {
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFilters(prev => ({ ...prev, [name]: value }));
  };

  return (
    <div className="filters-container card glass">
      <h3 className="filters-title">Filters</h3>
      
      <div className="filter-group">
        <label htmlFor="location">Location</label>
        <div className="select-wrapper">
          <select id="location" name="location" value={filters.location} onChange={handleChange}>
            <option value="All">Anywhere</option>
            <option value="Remote">Remote Only</option>
            <option value="On-site">On-site</option>
          </select>
        </div>
      </div>

      <div className="filter-group">
        <label htmlFor="type">Internship Type</label>
        <div className="select-wrapper">
          <select id="type" name="type" value={filters.type} onChange={handleChange}>
            <option value="All">All Types</option>
            <option value="Full-time">Full-time</option>
            <option value="Part-time">Part-time</option>
            <option value="Flexible">Flexible</option>
          </select>
        </div>
      </div>
    </div>
  );
};

export default Filters;
