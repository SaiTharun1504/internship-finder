import React, { useState, useEffect, useContext } from 'react';
import { internshipAPI } from '../../services/api';
import InternshipCard from '../../components/InternshipCard/InternshipCard';
import SearchBar from '../../components/SearchBar/SearchBar';
import Filters from '../../components/Filters/Filters';
import Loader from '../../components/Loader/Loader';
import { AuthContext } from '../../context/AuthContext';
import './Home.css';

const Home = () => {
  const [internships, setInternships] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [filters, setFilters] = useState({ location: 'All', type: 'All' });
  const [newAlert, setNewAlert] = useState(false);
  const { user } = useContext(AuthContext);

  useEffect(() => {
    const alertInterval = setInterval(() => {
      setNewAlert(true);
    }, 30000);
    return () => clearInterval(alertInterval);
  }, []);

  useEffect(() => {
    const fetchInternships = async () => {
      setLoading(true);
      setError(null);
      try {
        const data = await internshipAPI.getAll({ search: searchQuery, ...filters });
        setInternships(data);
      } catch (err) {
        setError('Failed to fetch internships. Please try again.');
      } finally {
        setLoading(false);
      }
    };

    const timer = setTimeout(() => {
      fetchInternships();
    }, 300);

    return () => clearTimeout(timer);
  }, [searchQuery, filters]);

  return (
    <div className="home-page page-wrapper">
      <div className="bg-blob blob-1"></div>
      <div className="bg-blob blob-2"></div>
      
      <div className="container">
        <div className="hero-section animate-fade-up">
          <div className="hero-badge animate-fade-in delay-300">
            🚀 Launch your career
          </div>
          <h1 className="hero-title">
            Find Your Dream <span className="text-gradient">Internship</span>
            {user && (
              <>
                , <br className="mobile-break" /><span className="text-gradient" style={{ background: 'linear-gradient(135deg, var(--warning) 0%, var(--primary) 100%)', WebkitBackgroundClip: 'text' }}>{user.name}</span>
              </>
            )}
          </h1>
          <p className="hero-subtitle">
            Discover premium opportunities to kickstart your career with top tech companies and fast-growing startups.
          </p>
          <div className="search-container-wrapper animate-fade-up delay-400">
            <SearchBar searchQuery={searchQuery} setSearchQuery={setSearchQuery} />
          </div>
        </div>

        <div className="content-grid">
          <aside className="filters-sidebar">
            <Filters filters={filters} setFilters={setFilters} />
          </aside>
          
          <main className="internships-list">
            {newAlert && (
              <div className="alert-toast glass card animate-fade-up">
                <div className="alert-content">
                  <span className="alert-badge">New</span>
                  <p>Fresh internships matching your profile just landed!</p>
                </div>
                <div className="alert-actions">
                  <button className="btn btn-primary btn-sm btn-click-effect" onClick={() => setNewAlert(false)}>Refresh List</button>
                  <button className="btn btn-outline btn-sm btn-click-effect" onClick={() => setNewAlert(false)}>Dismiss</button>
                </div>
              </div>
            )}

            <div className="list-header">
              <h2>{searchQuery || filters.location !== 'All' || filters.type !== 'All' ? 'Search Results' : 'Featured Internships'}</h2>
              <span className="results-count">{internships.length} results</span>
            </div>

            {loading ? (
              <div className="loader-wrapper"><Loader /></div>
            ) : error ? (
              <div className="error-state card glass animate-fade-in">
                <p>{error}</p>
                <button className="btn btn-primary btn-click-effect" onClick={() => setFilters({ location: 'All', type: 'All' })}>Retry</button>
              </div>
            ) : internships.length === 0 ? (
              <div className="empty-state card glass animate-fade-in">
                <div className="empty-icon">🔍</div>
                <h3>No internships found</h3>
                <p>Try adjusting your search terms or clearing your filters.</p>
                <button className="btn btn-outline mt-4 btn-click-effect" onClick={() => { setSearchQuery(''); setFilters({ location: 'All', type: 'All' }); }}>Clear Search</button>
              </div>
            ) : (
              <div className="cards-grid">
                {internships.map((internship, i) => (
                  <div key={internship.id} className={`delay-${Math.min((i+1)*100, 500)} animate-fade-up`}>
                    <InternshipCard internship={internship} />
                  </div>
                ))}
              </div>
            )}
          </main>
        </div>
      </div>
    </div>
  );
};

export default Home;
