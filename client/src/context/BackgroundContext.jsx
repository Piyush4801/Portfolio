import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { useAdaptivePerformance } from '../components/backgrounds/AdaptivePerformanceManager';

const BackgroundContext = createContext(null);
const ANIMATION_PREF_KEY = 'portfolio_animations_enabled';

export const BackgroundProvider = ({ children }) => {
  const [activeSection, setActiveSection] = useState('home');
  const [animationsEnabled, setAnimationsEnabled] = useState(() => {
    if (typeof window === 'undefined') return true;
    const saved = window.localStorage.getItem(ANIMATION_PREF_KEY);
    return saved === null ? true : saved === 'true';
  });

  // Section-specific interactive signals
  const [aboutProgress, setAboutProgress] = useState(0.25);
  const [hoveredSkill, setHoveredSkill] = useState(null);
  const [hoveredSkillCategory, setHoveredSkillCategory] = useState(null);
  const [hoveredProjectCategory, setHoveredProjectCategory] = useState(null);
  const [hoveredContributionStatus, setHoveredContributionStatus] = useState(null);
  const [contactInteraction, setContactInteraction] = useState({
    isFocused: false,
    hoveredSocial: null,
    successPulseId: 0,
  });

  useEffect(() => {
    if (typeof window !== 'undefined') {
      window.localStorage.setItem(ANIMATION_PREF_KEY, String(animationsEnabled));
    }
  }, [animationsEnabled]);

  const toggleAnimations = useCallback(() => {
    setAnimationsEnabled((prev) => !prev);
  }, []);

  const triggerContactSuccessPulse = useCallback(() => {
    setContactInteraction((prev) => ({
      ...prev,
      successPulseId: prev.successPulseId + 1,
    }));
  }, []);

  const setContactFocused = useCallback((isFocused) => {
    setContactInteraction((prev) =>
      prev.isFocused === isFocused ? prev : { ...prev, isFocused }
    );
  }, []);

  const setHoveredSocial = useCallback((hoveredSocial) => {
    setContactInteraction((prev) =>
      prev.hoveredSocial === hoveredSocial ? prev : { ...prev, hoveredSocial }
    );
  }, []);

  const performance = useAdaptivePerformance(animationsEnabled);

  const value = useMemo(
    () => ({
      activeSection,
      setActiveSection,
      animationsEnabled,
      setAnimationsEnabled,
      toggleAnimations,
      performance,
      aboutProgress,
      setAboutProgress,
      hoveredSkill,
      setHoveredSkill,
      hoveredSkillCategory,
      setHoveredSkillCategory,
      hoveredProjectCategory,
      setHoveredProjectCategory,
      hoveredContributionStatus,
      setHoveredContributionStatus,
      contactInteraction,
      triggerContactSuccessPulse,
      setContactFocused,
      setHoveredSocial,
    }),
    [
      activeSection,
      animationsEnabled,
      toggleAnimations,
      performance,
      aboutProgress,
      hoveredSkill,
      hoveredSkillCategory,
      hoveredProjectCategory,
      hoveredContributionStatus,
      contactInteraction,
      triggerContactSuccessPulse,
      setContactFocused,
      setHoveredSocial,
    ]
  );

  return <BackgroundContext.Provider value={value}>{children}</BackgroundContext.Provider>;
};

export const useBackground = () => {
  const ctx = useContext(BackgroundContext);
  if (!ctx) {
    throw new Error('useBackground must be used within a BackgroundProvider');
  }
  return ctx;
};
