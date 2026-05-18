import React, { useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FaMapMarkerAlt, FaDollarSign, FaClock, FaBookmark, FaRegBookmark } from 'react-icons/fa';
import { InternshipContext } from '../../context/InternshipContext';
import { AuthContext } from '../../context/AuthContext';
import './InternshipCard.css';

const InternshipCard = ({ internship }) => {
  const { toggleSave, isSaved } = useContext(InternshipContext);
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();
  const saved = isSaved(internship.id);

  const handleSave = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (!user) {
      navigate('/login');
      return;
    }
    toggleSave(internship);
  };

  return (
    <div className="internship-card card glass hover-lift animate-fade-up">
      <Link to={`/internship/${internship.id}`} className="card-link">
        <div className="card-header">
          <div className="logo-container">
            <img src={internship.logo} alt={internship.company} className="company-logo" />
          </div>
          <div className="header-info">
            <h3 className="job-title">{internship.title}</h3>
            <p className="company-name">{internship.company}</p>
          </div>
          <button 
            className="save-btn hover-scale btn-click-effect" 
            onClick={handleSave}
            aria-label={saved ? "Remove from saved" : "Save internship"}
          >
            {saved ? <FaBookmark size={24} className="icon-saved" /> : <FaRegBookmark size={24} className="icon-unsaved" />}
          </button>
        </div>
        
        <div className="card-details">
          <div className="detail-item">
            <FaMapMarkerAlt size={15} />
            <span>{internship.location}</span>
          </div>
          <div className="detail-item">
            <FaDollarSign size={15} />
            <span>{internship.stipend}</span>
          </div>
          <div className="detail-item">
            <FaClock size={15} />
            <span>{internship.type}</span>
          </div>
        </div>
        
        <div className="skills-container">
          {internship.skills.slice(0, 3).map((skill, index) => (
            <span key={index} className="skill-badge">{skill}</span>
          ))}
          {internship.skills.length > 3 && (
            <span className="skill-badge bonus-badge">+{internship.skills.length - 3}</span>
          )}
        </div>
        
        <div className="card-footer">
          <span className="posted-time">{internship.postedAt}</span>
          <span className="apply-btn-wrapper">
            View Details
            <span className="arrow-icon hover-scale">→</span>
          </span>
        </div>
      </Link>
    </div>
  );
};

export default InternshipCard;
