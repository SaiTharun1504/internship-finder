import React, { useContext } from 'react';
import { InternshipContext } from '../../context/InternshipContext';
import InternshipCard from '../../components/InternshipCard/InternshipCard';
import { FaBookmark } from 'react-icons/fa';
import './SavedInternships.css';

const SavedInternships = () => {
  const { savedInternships } = useContext(InternshipContext);

  return (
    <div className="saved-page container page-wrapper">
      <div className="bg-blob blob-1"></div>
      
      <div className="page-header animate-fade-up">
        <h1 className="page-title">
          <FaBookmark className="title-icon" size={36} />
          Saved Internships
        </h1>
        <p className="page-subtitle">You have {savedInternships.length} saved internships for later review.</p>
      </div>

      {savedInternships.length === 0 ? (
        <div className="empty-state card glass animate-fade-in delay-200">
          <div className="empty-icon">🔖</div>
          <h3>Your saved list is empty</h3>
          <p>You haven't saved any internships yet. Start browsing to find your match!</p>
        </div>
      ) : (
        <div className="cards-grid">
          {savedInternships.map((internship, i) => (
            <div key={internship.id} className={`animate-fade-up delay-${Math.min((i+1)*100, 500)}`}>
              <InternshipCard internship={internship} />
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default SavedInternships;
