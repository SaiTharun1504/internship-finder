import React, { useContext } from 'react';
import { AuthContext } from '../../context/AuthContext';
import { InternshipContext } from '../../context/InternshipContext';
import { FaBriefcase, FaBookmark, FaChartLine } from 'react-icons/fa';
import InternshipCard from '../../components/InternshipCard/InternshipCard';
import { useNavigate } from 'react-router-dom';
import './Dashboard.css';

const Dashboard = () => {
  const { user } = useContext(AuthContext);
  const { savedInternships, appliedInternships, recentlyViewed } = useContext(InternshipContext);
  const navigate = useNavigate();

  const stats = [
    { id: 1, label: 'Applied Internships', value: appliedInternships.length.toString(), icon: FaBriefcase, color: 'var(--primary)', glow: 'var(--primary-glow)' },
    { id: 2, label: 'Saved for Later', value: savedInternships.length.toString(), icon: FaBookmark, color: 'var(--warning)', glow: 'rgba(245, 158, 11, 0.2)' },
    { id: 3, label: 'Profile Views', value: '14', icon: FaChartLine, color: 'var(--success)', glow: 'rgba(16, 185, 129, 0.2)' },
  ];

  return (
    <div className="dashboard-page container page-wrapper">
      <div className="bg-blob blob-2"></div>
      
      <div className="dashboard-header animate-fade-up">
        <h1 className="dashboard-title">
          Welcome back, <span className="text-gradient">{user?.name}</span>
        </h1>
        <p className="dashboard-subtitle">Here's what's happening with your internship search today.</p>
      </div>

      <div className="stats-grid">
        {stats.map((stat, i) => {
          const Icon = stat.icon;
          return (
            <div 
              key={stat.id} 
              className={`stat-card card glass hover-lift animate-fade-up delay-${(i+1)*100}`}
            >
              <div className="stat-icon" style={{ backgroundColor: stat.glow, color: stat.color }}>
                <Icon size={24} />
              </div>
              <div className="stat-info">
                <h3>{stat.value}</h3>
                <p>{stat.label}</p>
              </div>
            </div>
          );
        })}
      </div>

      <div className="dashboard-content animate-fade-up delay-400">
        <div className="content-section card glass">
          <div className="section-header">
            <h2>Recently Viewed</h2>
            <button className="btn btn-outline btn-sm hover-scale" onClick={() => navigate('/')}>View All</button>
          </div>
          {recentlyViewed.length > 0 ? (
            <div className="cards-grid">
              {recentlyViewed.map((internship) => (
                <div key={internship.id} className="hover-scale">
                  <InternshipCard internship={internship} />
                </div>
              ))}
            </div>
          ) : (
            <div className="empty-state-small">
              <p>You haven't viewed any new internships today.</p>
              <button className="btn btn-primary mt-3 btn-click-effect" onClick={() => navigate('/')}>Browse Internships</button>
            </div>
          )}
        </div>

        <div className="content-section card glass">
          <div className="section-header">
            <h2>Recommended for You</h2>
          </div>
          <div className="cards-grid">
            {savedInternships.length > 0 ? (
              savedInternships.map((internship) => (
                <div key={internship.id} className="hover-scale">
                  <InternshipCard internship={internship} />
                </div>
              ))
            ) : (
              <div className="empty-state-small">
                <p>Save internships to get better recommendations.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
