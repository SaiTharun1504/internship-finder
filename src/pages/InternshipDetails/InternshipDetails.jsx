import React, { useState, useEffect, useContext } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { internshipAPI } from '../../services/api';
import { InternshipContext } from '../../context/InternshipContext';
import { FaMapMarkerAlt, FaDollarSign, FaClock, FaBookmark, FaRegBookmark, FaArrowLeft, FaBuilding, FaPaperPlane } from 'react-icons/fa';
import Loader from '../../components/Loader/Loader';
import './InternshipDetails.css';

const InternshipDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { toggleSave, isSaved, apply, isApplied, addViewed } = useContext(InternshipContext);
  
  const [internship, setInternship] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchDetails = async () => {
      setLoading(true);
      try {
        const data = await internshipAPI.getById(id);
        setInternship(data);
        if (data) {
          addViewed(data);
        }
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    fetchDetails();
  }, [id, addViewed]);

  if (loading) return <div className="page-wrapper"><Loader /></div>;
  if (error) return <div className="page-wrapper container"><div className="error-state card glass"><p>{error}</p><button className="btn btn-primary" onClick={() => navigate('/')}>Go Back</button></div></div>;
  if (!internship) return null;

  const saved = isSaved(internship.id);
  const applied = isApplied(internship.id);

  const handleApply = () => {
    apply(internship);
  };

  return (
    <div className="details-page container page-wrapper">
      <div className="bg-blob blob-1"></div>
      
      <button className="back-btn hover-scale" onClick={() => navigate(-1)}>
        <FaArrowLeft size={20} /> Back to Search
      </button>

      <div className="details-header card glass animate-fade-up">
        <div className="company-logo-large">
          <img src={internship.logo} alt={internship.company} />
        </div>
        <div className="header-main">
          <div className="title-row">
            <h1 className="job-title-large">{internship.title}</h1>
            <button 
              className="save-btn-large hover-scale btn-click-effect" 
              onClick={() => toggleSave(internship)}
              title={saved ? "Remove from saved" : "Save internship"}
            >
              {saved ? <FaBookmark size={28} className="icon-saved" /> : <FaRegBookmark size={28} className="icon-unsaved" />}
            </button>
          </div>
          <div className="company-row">
            <FaBuilding size={20} className="company-icon" />
            <h2 className="company-name-large">{internship.company}</h2>
          </div>
          <div className="meta-row">
            <span className="meta-item"><FaMapMarkerAlt size={18} /> {internship.location}</span>
            <span className="meta-item"><FaDollarSign size={18} /> {internship.stipend}</span>
            <span className="meta-item"><FaClock size={18} /> {internship.duration}</span>
          </div>
        </div>
      </div>

      <div className="details-content-grid">
        <div className="main-content card glass animate-fade-up delay-100">
          <section className="detail-section">
            <h3>About the Role</h3>
            <p>{internship.description}</p>
          </section>

          <section className="detail-section">
            <h3>Required Skills</h3>
            <div className="skills-container-large">
              {internship.skills.map((skill, index) => (
                <span key={index} className="skill-badge-large">{skill}</span>
              ))}
            </div>
          </section>

          <section className="detail-section">
            <h3>Who can apply</h3>
            <ul className="eligibility-list">
              <li>Are available for the {internship.type.toLowerCase()} duration.</li>
              <li>Have relevant skills and interests.</li>
              <li>Can start the internship immediately.</li>
            </ul>
          </section>
        </div>

        <div className="sidebar card glass animate-slide-in delay-200">
          <div className="sidebar-section">
            <h3>Quick Actions</h3>
            <button 
              className={`btn apply-btn-large btn-click-effect ${applied ? 'btn-outline' : 'btn-primary'}`} 
              onClick={handleApply}
              disabled={applied}
            >
              <FaPaperPlane size={18} /> {applied ? 'Successfully Applied' : 'Apply for this role'}
            </button>
          </div>
          
          <div className="sidebar-section info-box">
            <p><strong>Posted:</strong> {internship.postedAt}</p>
            <p><strong>Type:</strong> {internship.type}</p>
            <p><strong>Openings:</strong> 3</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default InternshipDetails;
