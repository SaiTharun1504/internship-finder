import React, { useContext } from 'react';
import { AuthContext } from '../../context/AuthContext';
import { FaUser, FaEnvelope, FaCog, FaShieldAlt, FaBell } from 'react-icons/fa';
import './Profile.css';

const Profile = () => {
  const { user } = useContext(AuthContext);

  return (
    <div className="profile-page container page-wrapper">
      <div className="bg-blob blob-2"></div>
      
      <div className="profile-card card glass animate-fade-up">
        <div className="profile-header">
          <div className="profile-avatar-large">
            <FaUser size={56} />
          </div>
          <div className="profile-header-info">
            <h1 className="profile-name">{user?.name}</h1>
            <p className="profile-role">Student Account</p>
          </div>
          <button className="btn btn-outline edit-btn hover-scale btn-click-effect">Edit Profile</button>
        </div>

        <div className="profile-content">
          <h3 className="section-subtitle">Account Details</h3>
          
          <div className="profile-details-grid">
            <div className="detail-row card hover-scale">
              <div className="detail-icon"><FaEnvelope size={22} /></div>
              <div className="detail-content">
                <h4>Email Address</h4>
                <p>{user?.email}</p>
              </div>
            </div>
            
            <div className="detail-row card hover-scale">
              <div className="detail-icon"><FaShieldAlt size={22} /></div>
              <div className="detail-content">
                <h4>Password & Security</h4>
                <p>Manage your password</p>
              </div>
            </div>

            <div className="detail-row card hover-scale">
              <div className="detail-icon"><FaBell size={22} /></div>
              <div className="detail-content">
                <h4>Notifications</h4>
                <p>Manage email alerts</p>
              </div>
            </div>

            <div className="detail-row card hover-scale">
              <div className="detail-icon"><FaCog size={22} /></div>
              <div className="detail-content">
                <h4>Preferences</h4>
                <p>App theme & settings</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
