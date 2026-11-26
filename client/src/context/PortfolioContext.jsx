import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { publicApi } from '../services/api';

const PortfolioContext = createContext(null);

export const PortfolioProvider = ({ children }) => {
  const [data, setData] = useState({
    profile: null,
    settings: null,
    projects: [],
    skills: [],
    experience: [],
    education: [],
    contributions: { curated: [], github: null },
    certifications: [],
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchAll = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const [
        profile,
        settings,
        projects,
        skills,
        experience,
        education,
        contributions,
        certifications,
      ] = await Promise.all([
        publicApi.getProfile(),
        publicApi.getSettings(),
        publicApi.getProjects(),
        publicApi.getSkills(),
        publicApi.getExperience(),
        publicApi.getEducation(),
        publicApi.getContributions(),
        publicApi.getCertifications(),
      ]);

      setData({
        profile,
        settings,
        projects: projects || [],
        skills: skills || [],
        experience: experience || [],
        education: education || [],
        contributions: contributions || { curated: [], github: null },
        certifications: certifications || [],
      });
    } catch (err) {
      setError(err.response?.data?.message || err.message || 'Failed to load portfolio data.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchAll();
  }, [fetchAll]);

  const value = useMemo(
    () => ({
      ...data,
      loading,
      error,
      refreshPortfolio: fetchAll,
    }),
    [data, loading, error, fetchAll]
  );

  return <PortfolioContext.Provider value={value}>{children}</PortfolioContext.Provider>;
};

export const usePortfolio = () => {
  const ctx = useContext(PortfolioContext);
  if (!ctx) {
    throw new Error('usePortfolio must be used within a PortfolioProvider');
  }
  return ctx;
};
