import React, { createContext, useState, useEffect, useCallback, useContext } from 'react';
import { getItem, setItem } from '../utils/localStorage';
import { AuthContext } from './AuthContext';

export const InternshipContext = createContext();

export const InternshipProvider = ({ children }) => {
  const { user } = useContext(AuthContext);

  const [savedInternships, setSavedInternships] = useState([]);
  const [appliedInternships, setAppliedInternships] = useState([]);
  const [recentlyViewed, setRecentlyViewed] = useState([]);
  const [isInitialized, setIsInitialized] = useState(false);

  // Load data when user changes
  useEffect(() => {
    if (user && user.email) {
      const email = user.email;
      const userData = getItem(`userData_${email}`, {
        savedInternships: [],
        appliedInternships: [],
        recentlyViewed: []
      });
      setSavedInternships(userData.savedInternships || []);
      setAppliedInternships(userData.appliedInternships || []);
      setRecentlyViewed(userData.recentlyViewed || []);
      setIsInitialized(true);
    } else {
      setIsInitialized(false);
      setSavedInternships([]);
      setAppliedInternships([]);
      setRecentlyViewed([]);
    }
  }, [user]);

  // Save data whenever it changes
  useEffect(() => {
    if (isInitialized && user && user.email) {
      const email = user.email;
      const currentData = {
        savedInternships,
        appliedInternships,
        recentlyViewed
      };
      setItem(`userData_${email}`, currentData);
    }
  }, [savedInternships, appliedInternships, recentlyViewed, isInitialized, user]);

  const toggleSave = (internship) => {
    setSavedInternships(prev => {
      const isSaved = prev.some(item => item.id === internship.id);
      if (isSaved) {
        return prev.filter(item => item.id !== internship.id);
      } else {
        return [...prev, internship];
      }
    });
  };

  const isSaved = (id) => savedInternships.some(item => item.id === id);

  const apply = (internship) => {
    if (!isApplied(internship.id)) {
      setAppliedInternships(prev => [...prev, internship]);
    }
  };

  const isApplied = (id) => appliedInternships.some(item => item.id === id);

  const addViewed = useCallback((internship) => {
    setRecentlyViewed(prev => {
      // Remove if it already exists to avoid duplicates
      const filtered = prev.filter(item => item.id !== internship.id);
      // Add to beginning, keep only last 5
      return [internship, ...filtered].slice(0, 5);
    });
  }, []);

  return (
    <InternshipContext.Provider value={{ 
      savedInternships, 
      toggleSave, 
      isSaved,
      appliedInternships,
      apply,
      isApplied,
      recentlyViewed,
      addViewed
    }}>
      {children}
    </InternshipContext.Provider>
  );
};
